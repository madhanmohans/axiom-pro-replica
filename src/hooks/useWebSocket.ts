"use client";

import { useEffect, useRef, useCallback } from "react";
import { useAppDispatch } from "@/store/hooks";
import { updatePrices, clearPriceDirection, addToken } from "@/store/tokensSlice";
import { Token, TokenPhase, PriceUpdate } from "@/types/token";

// Mock WebSocket that simulates real-time price updates
class MockWebSocket {
  private intervalId: NodeJS.Timeout | null = null;
  private listeners: Map<string, ((data: unknown) => void)[]> = new Map();
  private isConnected = false;
  
  connect() {
    if (this.isConnected) return;
    this.isConnected = true;
    
    // Simulate random price updates every 2-5 seconds
    this.intervalId = setInterval(() => {
      this.simulatePriceUpdate();
    }, 2000 + Math.random() * 3000);
    
    // Occasionally simulate new token arrivals
    setInterval(() => {
      if (Math.random() > 0.8) {
        this.simulateNewToken();
      }
    }, 10000);
    
    this.emit("connected", { status: "connected" });
  }
  
  disconnect() {
    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }
    this.isConnected = false;
    this.emit("disconnected", { status: "disconnected" });
  }
  
  on(event: string, callback: (data: unknown) => void) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event)!.push(callback);
  }
  
  off(event: string, callback: (data: unknown) => void) {
    const listeners = this.listeners.get(event);
    if (listeners) {
      const index = listeners.indexOf(callback);
      if (index > -1) {
        listeners.splice(index, 1);
      }
    }
  }
  
  private emit(event: string, data: unknown) {
    const listeners = this.listeners.get(event);
    if (listeners) {
      listeners.forEach((callback) => callback(data));
    }
  }
  
  private simulatePriceUpdate() {
    // Generate random price updates for existing tokens
    const tokenIds = [
      "1", "2", "3", "4", "5", "6", "7", "8", "9",
      "fs1", "fs2", "fs3", "fs4", "fs5", "fs6", "fs7", "fs8", "fs9",
      "m1", "m2", "m3", "m4", "m5", "m6", "m7", "m8", "m9",
    ];
    
    // Update 1-3 random tokens
    const numUpdates = 1 + Math.floor(Math.random() * 3);
    const updates: PriceUpdate[] = [];
    
    for (let i = 0; i < numUpdates; i++) {
      const tokenId = tokenIds[Math.floor(Math.random() * tokenIds.length)];
      const priceChange = 0.9 + Math.random() * 0.2; // -10% to +10%
      const direction: "up" | "down" | "neutral" = 
        priceChange > 1.02 ? "up" : priceChange < 0.98 ? "down" : "neutral";
      
      updates.push({
        tokenId,
        marketCap: Math.floor(Math.random() * 1000000 + 3000),
        volume: Math.floor(Math.random() * 100000 + 100),
        fee: Math.random() * 2,
        transactions: Math.floor(Math.random() * 100) + 1,
        direction,
      });
    }
    
    this.emit("priceUpdate", updates);
  }
  
  private simulateNewToken() {
    const names = [
      ["PEPE", "Pepe Coin"],
      ["DOGE", "Dogecoin Junior"],
      ["SHIB", "Shiba Token"],
      ["MOON", "Moonshot"],
      ["ROCKET", "Rocket Finance"],
    ];
    
    const randomName = names[Math.floor(Math.random() * names.length)];
    const phases: TokenPhase[] = ["new_pairs"];
    const phase = phases[Math.floor(Math.random() * phases.length)];
    
    const newToken: Token = {
      id: `new-${Date.now()}`,
      address: `${Math.random().toString(36).substring(2, 46)}`,
      displayAddress: `${Math.random().toString(36).substring(2, 6)}...${Math.random().toString(36).substring(2, 6)}`,
      symbol: randomName[0],
      name: randomName[1],
      protocol: Math.random() > 0.5 ? "pump_v1" : "virtual_curve",
      phase,
      createdAt: new Date(),
      age: "0s",
      socials: {},
      engagement: {
        views: 0,
        likes: 0,
        dislikes: 0,
        mutes: 0,
        comments: 0,
        totalInteractions: "0/0",
      },
      priceMetrics: {
        marketCap: Math.floor(Math.random() * 10000 + 3000),
        volume: Math.floor(Math.random() * 1000),
        fee: Math.random() * 0.5,
        transactions: Math.floor(Math.random() * 10),
      },
      riskMetrics: {
        health: Math.floor(Math.random() * 100),
        developerSell: Math.floor(Math.random() * 50),
        holdersScore: Math.floor(Math.random() * 100),
        rugScore: Math.floor(Math.random() * 30),
        concentration: Math.floor(Math.random() * 50),
      },
      userSolAmount: 0,
    };
    
    this.emit("newToken", { phase, token: newToken });
  }
}

// Singleton instance
let mockWsInstance: MockWebSocket | null = null;

function getMockWebSocket(): MockWebSocket {
  if (!mockWsInstance) {
    mockWsInstance = new MockWebSocket();
  }
  return mockWsInstance;
}

export function useWebSocket() {
  const dispatch = useAppDispatch();
  const wsRef = useRef<MockWebSocket | null>(null);
  
  useEffect(() => {
    const ws = getMockWebSocket();
    wsRef.current = ws;
    
    // Handle price updates
    const handlePriceUpdate = (data: unknown) => {
      const updates = data as PriceUpdate[];
      dispatch(updatePrices(updates));
      
      // Clear price direction after animation
      updates.forEach((update) => {
        setTimeout(() => {
          dispatch(clearPriceDirection(update.tokenId));
        }, 500);
      });
    };
    
    // Handle new tokens
    const handleNewToken = (data: unknown) => {
      const { phase, token } = data as { phase: TokenPhase; token: Token };
      dispatch(addToken({ phase, token }));
    };
    
    ws.on("priceUpdate", handlePriceUpdate);
    ws.on("newToken", handleNewToken);
    ws.connect();
    
    return () => {
      ws.off("priceUpdate", handlePriceUpdate);
      ws.off("newToken", handleNewToken);
      // Don't disconnect on unmount - keep the mock running
    };
  }, [dispatch]);
  
  const disconnect = useCallback(() => {
    wsRef.current?.disconnect();
  }, []);
  
  return { disconnect };
}


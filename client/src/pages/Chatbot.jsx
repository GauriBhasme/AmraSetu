import React, { useCallback, useEffect, useState } from "react";
import ChatbotSection from "../components/ChatbotSection";
import { useApp } from "../context/AppContext";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const formatTime = () =>
  new Date().toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

const safeText = (value) => {
  if (typeof value === "string") return value;
  if (value === null || value === undefined) return "";
  if (typeof value === "object") {
    return value.reply || value.message || JSON.stringify(value);
  }
  return String(value);
};

export default function Chatbot() {
  const { setLastPlaces } = useApp();
  const [chatInput, setChatInput] = useState("");
  const [places, setPlaces] = useState([]);
  const [isTyping, setIsTyping] = useState(false);
  const [selectedLanguage, setSelectedLanguage] =
    useState("English");
  const [userLocation, setUserLocation] = useState({
    lat: 20.9374,
    lng: 77.7796,
  });
  const [chatMessages, setChatMessages] = useState([
    {
      id: crypto.randomUUID(),
      text: "Namaste! I am AmraSathi. Ask me for nearby hospitals, PGs, cafes, offices, colleges, temples, schemes, or local services.",
      sender: "bot",
      timestamp: formatTime(),
    },
  ]);

  useEffect(() => {
    if (!navigator.geolocation) return;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          lat: position.coords.latitude,
          lng: position.coords.longitude,
        });
      },
      () => undefined,
      {
        enableHighAccuracy: true,
        maximumAge: 300000,
        timeout: 8000,
      }
    );
  }, []);

  const handleQuickChatQuery = useCallback((query) => {
    setChatInput(query);
  }, []);

  const handleChatSubmit = async (event) => {
    event.preventDefault();

    const messageText = chatInput.trim();
    if (!messageText || isTyping) return;

    const userMessage = {
      id: crypto.randomUUID(),
      text: messageText,
      sender: "user",
      timestamp: formatTime(),
    };

    const historyForApi = [...chatMessages, userMessage].map(
      ({ sender, text }) => ({
        sender,
        text: safeText(text),
      })
    );

    setChatMessages((previous) => [...previous, userMessage]);
    setChatInput("");
    setPlaces([]);
    setLastPlaces([]);
    setIsTyping(true);

    try {
      const response = await fetch(`${API_URL}/chat/send`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          message: messageText,
          language: selectedLanguage,
          lat: userLocation.lat,
          lng: userLocation.lng,
          history: historyForApi,
        }),
      });

      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        const body = await response.text();
        throw new Error(
          `Expected JSON but received ${contentType || "unknown"}: ${body.slice(0, 80)}`
        );
      }

      const data = await response.json();
      if (!response.ok || data.success === false) {
        throw new Error(data.reply || data.message || "Chat request failed");
      }

      const nextPlaces = Array.isArray(data.places) ? data.places : [];
      setPlaces(nextPlaces);
      setLastPlaces(nextPlaces);

      const botMessage = {
        id: crypto.randomUUID(),
        text: safeText(data.reply),
        sender: "bot",
        timestamp: formatTime(),
        type: data.type,
        transport: data.transport || null,
      };

      setChatMessages((previous) => [...previous, botMessage]);
    } catch (error) {
      console.error("Chat submit failed:", error);
      setPlaces([]);
      setLastPlaces([]);
      setChatMessages((previous) => [
        ...previous,
        {
          id: crypto.randomUUID(),
          text:
            "Sorry, I could not reach the AI service. Please check the backend and try again.",
          sender: "bot",
          timestamp: formatTime(),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <ChatbotSection
      chatMessages={chatMessages}
      chatInput={chatInput}
      setChatInput={setChatInput}
      places={places}
      isTyping={isTyping}
      handleChatSubmit={handleChatSubmit}
      handleQuickChatQuery={handleQuickChatQuery}
      selectedLanguage={selectedLanguage}
      setSelectedLanguage={setSelectedLanguage}
    />
  );
}

import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import io, { Socket } from "socket.io-client";
import "./DroneFeed.css";

interface DroneFeedProps {
  eventId?: number;
  coordinates?: { x: number; y: number } | null;
  onFlightComplete?: (eventId?: number) => void;
  onEventCreated?: (eventId: number) => void;
  autoCreateEvent?: boolean;
}

export function DroneFeed({ 
  coordinates, 
  onFlightComplete, 
  onEventCreated,
  autoCreateEvent = true 
}: DroneFeedProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const navigate = useNavigate();
  const [socket, setSocket] = useState<Socket | null>(null);
  const [isConnected, setIsConnected] = useState(false);
  const [fps, setFps] = useState(0);
  const [isFlying, setIsFlying] = useState(false);
  const [flightStatus, setFlightStatus] = useState("");
  const [currentEventId, setCurrentEventId] = useState<number | null>(null);
  const frameCountRef = useRef(0);
  const lastFrameTimeRef = useRef(Date.now());

  // Connect to WebSocket for camera feed
  useEffect(() => {
    const newSocket = io("http://localhost:3000/camera", {
      transports: ["websocket"],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    newSocket.on("connect", () => {
      console.log("Connected to drone camera");
      setIsConnected(true);
    });

    newSocket.on("disconnect", () => {
      console.log("Disconnected from drone camera");
      setIsConnected(false);
    });

    newSocket.on("frame", (data: { data: string; width: number; height: number; timestamp: number }) => {
      if (!canvasRef.current) return;

      try {
        const imageData = atob(data.data);
        const buffer = new Uint8Array(imageData.length);
        for (let i = 0; i < imageData.length; i++) {
          buffer[i] = imageData.charCodeAt(i);
        }

        const imageDataObj = new ImageData(
          new Uint8ClampedArray(buffer),
          data.width,
          data.height
        );

        const canvas = canvasRef.current;
        
        if (canvas.width !== data.width || canvas.height !== data.height) {
          canvas.width = data.width;
          canvas.height = data.height;
        }

        const ctx = canvas.getContext("2d");
        if (ctx) {
          ctx.putImageData(imageDataObj, 0, 0);
        }

        frameCountRef.current++;
        const now = Date.now();
        if (now - lastFrameTimeRef.current >= 1000) {
          setFps(frameCountRef.current);
          frameCountRef.current = 0;
          lastFrameTimeRef.current = now;
        }
      } catch (error) {
        console.error("Error rendering frame:", error);
      }
    });

    setSocket(newSocket);

    return () => {
      newSocket.close();
    };
  }, []);

  const createNewEvent = async (x: number, y: number) => {
    try {
      const token = localStorage.getItem("token");
      const eventData = {
        title: `Drone Inspection - ${new Date().toLocaleString()}`,
        description: `Automated drone flight to coordinates (${x}, ${y})`,
        territory: "Perimeter Area",
        coordinates: `${x}, ${y}`,
        startTime: new Date().toISOString(),
        status: "Aktyvus",
      };

      const response = await fetch("http://localhost:3000/ivykis", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(eventData),
      });

      if (!response.ok) {
        throw new Error("Failed to create event");
      }

      const newEvent = await response.json();
      setCurrentEventId(newEvent.id);
      
      if (onEventCreated) {
        onEventCreated(newEvent.id);
      }
      
      console.log(`Event created with ID: ${newEvent.id}`);
      return newEvent.id;
    } catch (error) {
      console.error("Failed to create event:", error);
      return null;
    }
  };

  const flyToCoordinates = async (x: number, y: number) => {
    console.log(`🛫 Sending drone to coordinates: x=${x}, y=${y}`); // Debug log
    
    setIsFlying(true);
    setFlightStatus(`Creating event and flying to coordinates (${x}, ${y})...`);
    
    try {
      // Create event first if auto-create is enabled and no event exists
      let eventId = currentEventId;
      if (autoCreateEvent && !eventId) {
        setFlightStatus(`Creating event for drone inspection...`);
        eventId = await createNewEvent(x, y);
        if (eventId) {
          setFlightStatus(`Event #${eventId} created. Flying to (${x}, ${y})...`);
        }
      }

      const token = localStorage.getItem("token");
      const response = await fetch("http://localhost:3000/webots/fly", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ x, y }),
      });

      const result = await response.json();
      console.log("Flight API response:", result);
      
      if (result.success) {
        setFlightStatus(`Arrived at (${x}, ${y})`);
        setTimeout(() => {
          setIsFlying(false);
          if (onFlightComplete) {
            onFlightComplete(eventId || undefined);
          }
          if (eventId) {
            setTimeout(() => {
              navigate(`/event-map/${eventId}`);
            }, 2000);
          }
        }, 3000);
      } else {
        setFlightStatus(`Flight failed: ${result.message}`);
        setIsFlying(false);
      }
    } catch (error) {
      console.error("Error flying to coordinates:", error);
      setFlightStatus("Error connecting to drone controller");
      setIsFlying(false);
    }
  };

  const takeScreenshot = () => {
    if (canvasRef.current && currentEventId) {
      const canvas = canvasRef.current;
      const screenshot = canvas.toDataURL("image/png");
      
      const timestamp = new Date().toISOString();
      const screenshotData = {
        id: Date.now(),
        eventId: currentEventId,
        image: screenshot,
        timestamp: timestamp,
        coordinates: coordinates,
      };
      
      const savedScreenshots = JSON.parse(localStorage.getItem("drone_screenshots") || "[]");
      savedScreenshots.push(screenshotData);
      localStorage.setItem("drone_screenshots", JSON.stringify(savedScreenshots));
      
      setFlightStatus(`Screenshot saved for event #${currentEventId}`);
      setTimeout(() => {
        if (!isFlying) setFlightStatus("");
      }, 2000);
    } else if (!currentEventId) {
      setFlightStatus("Please fly to a location first to create an event");
      setTimeout(() => {
        if (!isFlying) setFlightStatus("");
      }, 2000);
    }
  };

  // Debug log to see what coordinates are being received
  console.log("DroneFeed received coordinates:", coordinates);

  return (
    <div className="drone-feed-container">
      <div className="drone-feed-header">
        <h3>Tiesioginė drono transliacija</h3>
        <div className="drone-status">
          <span className={`status-dot ${isConnected ? "connected" : "disconnected"}`}></span>
          <span>{isConnected ? "Connected" : "Disconnected"}</span>
          {isConnected && <span className="fps-counter">{fps} FPS</span>}
          {currentEventId && (
            <span className="event-badge" onClick={() => navigate(`/event-map/${currentEventId}`)}>
              Event #{currentEventId}
            </span>
          )}
        </div>
      </div>
      
      <div className="drone-video-wrapper">
        <canvas ref={canvasRef} className="drone-canvas" />
        {!isConnected && (
          <div className="drone-placeholder">
            <p>Laukiama drono prisijungimo...</p>
            <p className="drone-hint">Įsitikinkite, kad Webots veikia</p>
          </div>
        )}
        {isFlying && (
          <div className="flight-overlay">
            <div className="flight-spinner"></div>
            <p>{flightStatus}</p>
          </div>
        )}
      </div>
      
      <div className="drone-controls">
        {coordinates && (
          <button 
            onClick={() => flyToCoordinates(coordinates.x, coordinates.y)}
            disabled={isFlying || !isConnected}
            className="fly-button"
          >
            {isFlying ? "Flying..." : `Inspect Location (${coordinates.x}, ${coordinates.y})`}
          </button>
        )}
        <button 
          onClick={takeScreenshot}
          disabled={!isConnected || !currentEventId}
          className="screenshot-button"
        >
          📸 Padaryti ekrano kopiją
        </button>
      </div>
      
      {flightStatus && !isFlying && (
        <div className="flight-status-message">
          {flightStatus}
        </div>
      )}
    </div>
  );
}
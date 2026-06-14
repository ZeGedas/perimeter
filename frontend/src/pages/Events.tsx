import { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import io from "socket.io-client";
import "./Dashboard.css";

const API_URL = "http://localhost:3000";

type EventItem = {
  id: number;
  title: string;
  territory: string;
  startTime: string | null;
  endTime: string | null;
  coordinates: string | null;
  status: "Aktyvus" | "Užbaigtas";
};

function Events() {
  const navigate = useNavigate();
  const [events, setEvents] = useState<EventItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [status, setStatus] = useState("");
  const [expandedEventId, setExpandedEventId] = useState<number | null>(null);
  const [showHiddenEvent, setShowHiddenEvent] = useState(false);
  const droneSocketRef = useRef<any>(null);
  //const [liveEventId, setLiveEventId] = useState<number | null>(null);
  const LIVE_EVENT_ID = 1;

  // Hardcoded test events
  const testEvents = [
    {
      id: 998,
      title: "OLDER EVENT - Recorded Footage",
      territory: "North Perimeter",
      startTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
      endTime: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000 + 3600000).toISOString(),
      coordinates: "45, -20",
      status: "Užbaigtas" as const
    },
    // {
    //   id: 999,
    //   title: "LIVE EVENT - Current Feed",
    //   territory: "Test Area",
    //   startTime: new Date().toISOString(),
    //   endTime: null,
    //   coordinates: "33, -32",
    //   status: "Aktyvus" as const
    // }
  ];

  const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    if (!token) {
      navigate("/");
      throw new Error("Prisijungimo sesija nerasta");
    }
    return { Authorization: `Bearer ${token}` };
  };

  const formatDateTime = (value: string | null) => {
    if (!value) return "-";
    return new Date(value).toLocaleString("lt-LT");
  };

  const loadEvents = async () => {
    try {
      setStatus("");
      setLoading(true);

      const response = await fetch(`${API_URL}/ivykis`, {
        headers: getAuthHeaders(),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          Array.isArray(data.message)
            ? data.message.join(", ")
            : data.message || "Failed to get events",
        );
      }

      const eventsArray = Array.isArray(data) ? data : [];
      eventsArray.sort((a, b) => 
        new Date(b.startTime).getTime() - new Date(a.startTime).getTime()
      );
      
      setEvents(eventsArray);
    } catch (err) {
      setEvents([]);
      setStatus(err instanceof Error ? err.message : "An error occurred");
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (eventId: number) => {
    if (expandedEventId === eventId) {
      setExpandedEventId(null);
    } else {
      setExpandedEventId(eventId);
    }
  };

  useEffect(() => {
    loadEvents();
    const interval = setInterval(loadEvents, 10000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    droneSocketRef.current = io("http://localhost:3000/drone", {
      transports: ["websocket"],
    });

    const socket = droneSocketRef.current;

    socket.on("connect", () => {
      console.log("Drone socket connected");
    });

    socket.on("drone-request", async (payload: any) => {
      console.log("DRONE REQUEST:", payload);

      // payload dabar VISADA yra čia
      if (!payload) {
        console.warn("Empty payload received");
        return;
      }

      const ok = window.confirm(
        `Ar iškviesti droną į (${payload.x}, ${payload.y})?`
      );

      if (!ok) return;

      try {
        const res = await fetch("http://localhost:3000/webots/fly", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            x: payload.x,
            y: payload.y,
          }),
        });

        if (!res.ok) {
          throw new Error("Request failed");
        }

        console.log("Drone sent");
      } catch (err) {
        console.error(err);
        alert("Nepavyko susisiekti su dronu");
      }
    });

    return () => {
      socket.disconnect();
    };
  }, []);
  
  useEffect(() => {
    const handler = async (event: any) => {
      const { x, y } = event.detail;

      const ok = window.confirm('Ar iškviesti droną?');

      if (!ok) return;

      try {
        await fetch("http://localhost:3000/webots/fly", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ x, y })
        });

        console.log("Drone sent");
      } catch {
        alert("Nepavyko susisiekti su dronų serveriu");
      }
    };

    window.addEventListener("DRONE_REQUEST", handler);
    return () => window.removeEventListener("DRONE_REQUEST", handler);
  }, []);

  const hiddenEvent: EventItem = {
    id: 999,
    title: "LIVE EVENT - Current Feed",
    territory: "Test Area",
    startTime: new Date().toISOString(),
    endTime: null,
    coordinates: "33, -32",
    status: "Aktyvus"
  };

  const liveEvent: EventItem = {
    id: LIVE_EVENT_ID,
    title: "LIVE EVENT - Current Feed",
    territory: "Real Time",
    startTime: new Date().toISOString(),
    endTime: null,
    coordinates: "33, -32",
    status: "Aktyvus",
  };


  const allEvents = [
    liveEvent,
    ...testEvents,
    ...events,
  ];

  return (
    <div className="dashboard-page">
      <main className="dashboard-content">
        <header className="topbar">
          <div>
            <h1>Įvykiai</h1>
            <p>Paskutiniai sistemoje užfiksuoti įvykiai.</p>
          </div>
        </header>

        {status && <p className="dashboard-status">{status}</p>}

        <section className="panel">
          <div className="panel-header">
            <h2>Įvykių sąrašas</h2>
            <span>{allEvents.length} įvyk.</span>
          </div>

          {loading ? (
            <p className="dashboard-status">Kraunami įvykiai...</p>
          ) : (
            <div className="alert-list">
              {allEvents.length > 0 ? (
                allEvents.map((event) => {
                  const isExpanded = expandedEventId === event.id;
                  
                  return (
                    <div key={event.id} className="alert-item">
                      <div 
                        className="alert-item-header"
                        onClick={() => toggleExpand(event.id)}
                        style={{ cursor: 'pointer' }}
                      >
                        <div className="alert-item-content">
                          <strong>{event.title}</strong>
                          <p>{event.territory}</p>
                          {event.coordinates && (
                            <p className="coordinates-hint">
                              {event.coordinates}
                            </p>
                          )}
                        </div>

                        <div className="alert-meta">
                          <span
                            className={`sensor-status ${
                              event.status === "Aktyvus" ? "warn" : "ok"
                            }`}
                          >
                            {event.status === "Aktyvus" ? "LIVE" : "COMPLETED"}
                          </span>
                          <small>{formatDateTime(event.startTime)}</small>
                          <span className="expand-icon">
                            {isExpanded ? '▼' : '▶'}
                          </span>
                        </div>
                      </div>

                      {/* Expandable Content */}
                      {isExpanded && (
                        <div className="alert-item-expanded">
                          {event.id === LIVE_EVENT_ID ? (
                            <LiveVideoFeed />
                          ) : event.id === 998 ? (
                            <RecordedVideoFeed eventId={event.id} />
                          ) : (
                            <div className="video-placeholder">
                              <p>No video feed available for this event</p>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })
              ) : (
                <div className="empty-state">
                  <p>No events found</p>
                </div>
              )}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

// Live video feed component
function LiveVideoFeed() {
  const [isConnected, setIsConnected] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const socketRef = useRef<any>(null);

  useEffect(() => {
    socketRef.current = io("http://localhost:3000/camera", {
      transports: ["websocket"],
      reconnection: true,
    });

    socketRef.current.on("connect", () => {
      console.log("Connected to camera feed");
      setIsConnected(true);
    });

    socketRef.current.on("disconnect", () => {
      console.log("Disconnected from camera feed");
      setIsConnected(false);
    });

    socketRef.current.on("frame", (data: { data: string; width: number; height: number }) => {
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
      } catch (error) {
        console.error("Error rendering frame:", error);
      }
    });

    return () => {
      if (socketRef.current) {
        socketRef.current.close();
      }
    };
  }, []);

  return (
    <div>
      <div style={{ marginBottom: '10px' }}>
        <strong>Live Drone Feed</strong>
      </div>
      <canvas 
        ref={canvasRef} 
        style={{ 
          width: '100%', 
          maxWidth: '640px', 
          height: 'auto', 
          background: '#000',
          borderRadius: '4px'
        }} 
      />
      {!isConnected && (
        <p style={{ color: '#999', marginTop: '10px', fontSize: '14px' }}>
          Laukiama drono prisijungimo...
        </p>
      )}
    </div>
  );
}

// Recorded video feed component - reads frames from a folder and plays them sequentially
function RecordedVideoFeed({ eventId }: { eventId: number }) {
  const [currentFrame, setCurrentFrame] = useState(0);
  const [totalFrames, setTotalFrames] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    // Count how many frames we have
    const loadFrames = async () => {
      setLoading(true);
      setError(null);
      let frameCount = 0;
      
      for (let i = 0; i < 1000; i++) {
        const frameNum = String(i).padStart(5, '0');
        const framePath = `/frames/frame_${frameNum}.ppm`;
        
        try {
          const response = await fetch(framePath, { method: 'HEAD' });
          if (response.ok) {
            frameCount++;
          } else {
            break;
          }
        } catch {
          break;
        }
      }
      
      setTotalFrames(frameCount);
      console.log(`Total frames found: ${frameCount}`);
      
      if (frameCount === 0) {
        setError('No frames found in /public/frames/');
      }
      setLoading(false);
    };
    
    loadFrames();
  }, []);

  useEffect(() => {
    if (totalFrames === 0) return;
    
    intervalRef.current = setInterval(() => {
      if (isPlaying) {
        setCurrentFrame((prev) => (prev + 1) % totalFrames);
      }
    }, 100);
    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [totalFrames, isPlaying]);

  if (loading) {
    return (
      <div>
        <strong>Nufilmuota medžiaga (Event #{eventId})</strong>
        <p style={{ color: '#999', marginTop: '10px' }}>Loading frames...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div>
        <strong>Nufilmuota medžiaga (Event #{eventId})</strong>
        <p style={{ color: '#f44336', marginTop: '10px' }}>{error}</p>
        <p style={{ color: '#999', fontSize: '12px' }}>
          Įsitikinkite, kad jūsų kadrų failai yra: /public/frames/frame_00000.ppm, frame_00001.ppm, ir t.t.
        </p>
      </div>
    );
  }

  if (totalFrames === 0) {
    return (
      <div>
        <strong>Nufilmuota medžiaga (Event #{eventId})</strong>
        <p style={{ color: '#999', marginTop: '10px' }}>No frames found.</p>
      </div>
    );
  }

  const frameNum = String(currentFrame).padStart(5, '0');
  const framePath = `/frames/frame_${frameNum}.ppm`;

  return (
    <div>
      <div style={{ marginBottom: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <strong>Nufilmuota medžiaga (Event #{eventId})</strong>
        <div>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            style={{ 
              padding: '4px 12px', 
              marginLeft: '10px',
              background: '#e94560',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer'
            }}
          >
            {isPlaying ? '⏸ Pause' : '▶ Play'}
          </button>
        </div>
      </div>
      
      {/* Display the current frame as an image */}
      <img 
        src={framePath}
        alt={`Frame ${currentFrame}`}
        style={{ 
          width: '100%', 
          maxWidth: '640px', 
          height: 'auto', 
          background: '#000',
          borderRadius: '4px'
        }}
        onError={(e) => {
          console.error(`Failed to load: ${framePath}`);
        }}
      />
      
      <p style={{ color: '#999', marginTop: '10px', fontSize: '12px' }}>
        Frame {currentFrame + 1} / {totalFrames}
      </p>
    </div>
  );
}

export default Events;
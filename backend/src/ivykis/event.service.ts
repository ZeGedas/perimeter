const API_URL = "http://localhost:3000";

export interface EventData {
  title: string;
  description?: string;
  territory?: string;
  coordinates?: string;
  triggeredSensorId?: number;
  startTime?: string;
}

export const createEvent = async (eventData: EventData) => {
  const token = localStorage.getItem("token");
  
  const response = await fetch(`${API_URL}/ivykis`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      ...eventData,
      startTime: eventData.startTime || new Date().toISOString(),
      status: "Aktyvus",
    }),
  });

  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.message || "Failed to create event");
  }

  return await response.json();
};

export const getEventById = async (eventId: number) => {
  const token = localStorage.getItem("token");
  
  const response = await fetch(`${API_URL}/ivykis/${eventId}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Failed to fetch event");
  }

  return await response.json();
};

export const updateEvent = async (eventId: number, data: Partial<EventData>) => {
  const token = localStorage.getItem("token");
  
  const response = await fetch(`${API_URL}/ivykis/${eventId}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Failed to update event");
  }

  return await response.json();
};
const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Types
export type StoreStatus = "pending" | "approved" | "rejected";

export interface Store {
  _id: string;
  storeName: string;
  managerEmail: string;
  description: string;
  address: string;
  phone: string;
  status: StoreStatus;
  rejectionReason?: string;
  createdAt: string;
  updatedAt: string;
}

export interface ApplyStoreInput {
  managerEmail: string;
  storeName: string;
  description?: string;
  address: string;
  phone: string;
}

export interface UpdateStoreInput {
  storeName: string;
  description?: string;
  address: string;
  phone: string;
}

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

// Shared API handler
async function handleResponse<T>(response: Response): Promise<T> {
  const result: ApiResponse<T> = await response.json();

  if (!response.ok || !result.success) {
    throw new Error(result.message || "Something went wrong.");
  }

  return result.data;
}

// Manager applies for a store
export async function applyForStore(data: ApplyStoreInput) {
  const response = await fetch(`${API_URL}/api/stores/apply`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return handleResponse<Store>(response);
}

// Manager gets their store
export async function getMyStore(managerEmail: string) {
  const response = await fetch(
    `${API_URL}/api/stores/my/${encodeURIComponent(managerEmail)}`,
    {
      method: "GET",
      cache: "no-store",
    },
  );

  return handleResponse<Store>(response);
}

// Manager resubmits rejected application
export async function resubmitStoreApplication(
  managerEmail: string,
  data: UpdateStoreInput,
) {
  const response = await fetch(
    `${API_URL}/api/stores/my/${encodeURIComponent(managerEmail)}/resubmit`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    },
  );

  return handleResponse<Store>(response);
}

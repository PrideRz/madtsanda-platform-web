"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { httpClient } from "@/lib/http/client";
import logger from "@/lib/logger";
import { errorFormat } from "@/lib/error";
import type {
  PopupApiItem,
  PopupCreateDTO,
  PopupItem,
  PopupStatusDTO,
} from "@/types/dto/popup";

function normalizePopupItem(item: PopupApiItem): PopupItem {
  return {
    ...item,
    isActive: item.isActive === true || item.isActive === 1,
    showTitle: item.showTitle === true || item.showTitle === 1,
    showDescription: item.showDescription === true || item.showDescription === 1,
  };
}

export async function getActivePopupsService(): Promise<PopupItem[]> {
  try {
    const result = await httpClient<PopupApiItem[]>("/popup/active", {
      method: "GET",
      cache: "no-store",
    });

    return result.ok ? result.data.map(normalizePopupItem) : [];
  } catch (error: unknown) {
    logger.error(errorFormat(error));
    return [];
  }
}

export async function getAllPopupsService(): Promise<PopupItem[]> {
  try {
    const result = await httpClient<PopupApiItem[]>("/popup", {
      method: "GET",
      cache: "no-store",
    });

    return result.ok ? result.data.map(normalizePopupItem) : [];
  } catch (error: unknown) {
    logger.error(errorFormat(error));
    return [];
  }
}

export async function createPopupService(
  data: PopupCreateDTO,
): Promise<{ success: boolean; message: string; data: PopupItem | null }> {
  try {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("description", data.description || "");
    formData.append("showTitle", String(data.showTitle));
    formData.append("showDescription", String(data.showDescription));
    formData.append("buttonLabel", data.buttonLabel || "");
    formData.append("buttonUrl", data.buttonUrl || "");
    formData.append("isActive", String(data.isActive));
    formData.append("sortOrder", String(data.sortOrder));

    if (data.image instanceof File) {
      formData.append("image", data.image);
    }

    const result = await httpClient<PopupApiItem>("/popup", {
      method: "POST",
      body: formData,
    });

    if (!result.ok) {
      return {
        success: false,
        message: result.error || "Popup gagal disimpan.",
        data: null,
      };
    }

    revalidateTag("popups", "default");
    revalidatePath("/");
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/popup");

    return {
      success: true,
      message: result.message || "Popup berhasil disimpan.",
      data: normalizePopupItem(result.data),
    };
  } catch (error: unknown) {
    logger.error(errorFormat(error));
    return {
      success: false,
      message: "Popup gagal disimpan.",
      data: null,
    };
  }
}

export async function updatePopupStatusService(
  id: string,
  data: PopupStatusDTO,
): Promise<boolean> {
  try {
    const result = await httpClient<PopupApiItem>(`/popup/${id}/status`, {
      method: "PATCH",
      body: data,
    });

    if (!result.ok) return false;

    revalidateTag("popups", "default");
    revalidatePath("/");
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/popup");
    return true;
  } catch (error: unknown) {
    logger.error(errorFormat(error));
    return false;
  }
}

export async function updatePopupService(
  id: string,
  data: PopupCreateDTO,
): Promise<boolean> {
  try {
    const formData = new FormData();
    formData.append("title", data.title);
    formData.append("description", data.description || "");
    formData.append("showTitle", String(data.showTitle));
    formData.append("showDescription", String(data.showDescription));
    formData.append("buttonLabel", data.buttonLabel || "");
    formData.append("buttonUrl", data.buttonUrl || "");
    formData.append("isActive", String(data.isActive));
    formData.append("sortOrder", String(data.sortOrder));

    if (data.image instanceof File) {
      formData.append("image", data.image);
    }

    const result = await httpClient<PopupApiItem>(`/popup/${id}`, {
      method: "PUT",
      body: formData,
    });

    if (!result.ok) return false;

    revalidateTag("popups", "default");
    revalidatePath("/");
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/popup");
    return true;
  } catch (error: unknown) {
    logger.error(errorFormat(error));
    return false;
  }
}

export async function deletePopupService(id: string): Promise<boolean> {
  try {
    const result = await httpClient<PopupApiItem>(`/popup/${id}`, {
      method: "DELETE",
    });

    if (!result.ok) return false;

    revalidateTag("popups", "default");
    revalidatePath("/");
    revalidatePath("/dashboard");
    revalidatePath("/dashboard/popup");
    return true;
  } catch (error: unknown) {
    logger.error(errorFormat(error));
    return false;
  }
}

"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function tambahTugas(formData: FormData) {
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const dueDate = String(formData.get("dueDate") || "");

  if (!title || !dueDate) {
    throw new Error("Judul dan tanggal tugas wajib diisi.");
  }

  await prisma.studentTask.create({
    data: {
      title,
      description: description || null,
      dueDate: new Date(`${dueDate}T00:00:00`),
    },
  });

  revalidatePath("/");
}

export async function ambilTugas(keyword: string = "") {
  return await prisma.studentTask.findMany({
    where: keyword
      ? {
          OR: [
            {
              title: {
                contains: keyword,
                mode: "insensitive",
              },
            },
            {
              description: {
                contains: keyword,
                mode: "insensitive",
              },
            },
          ],
        }
      : undefined,
    orderBy: {
      createdAt: "desc",
    },
  });
}

export async function ubahTugas(formData: FormData) {
  const id = Number(formData.get("id"));
  const title = String(formData.get("title") || "").trim();
  const description = String(formData.get("description") || "").trim();
  const dueDate = String(formData.get("dueDate") || "");
  const isCompleted = formData.get("isCompleted") === "true";

  if (!id || !title || !dueDate) {
    throw new Error("Data tugas tidak lengkap.");
  }

  await prisma.studentTask.update({
    where: { id },
    data: {
      title,
      description: description || null,
      dueDate: new Date(`${dueDate}T00:00:00`),
      isCompleted,
    },
  });

  revalidatePath("/");
}

export async function hapusTugas(formData: FormData) {
  const id = Number(formData.get("id"));

  if (!id) {
    throw new Error("ID tugas tidak valid.");
  }

  await prisma.studentTask.delete({
    where: { id },
  });

  revalidatePath("/");
}

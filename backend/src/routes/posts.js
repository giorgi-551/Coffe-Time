import { Router } from "express";
import { PrismaClient } from "@prisma/client";
import { z } from "zod";

const prisma = new PrismaClient();
const router = Router();

const PostSchema = z.object({
  title: z.string().min(1),
  content: z.string().min(1),
  author: z.string().min(1),
  date: z.string().datetime().or(z.string().min(1)),
  imageUrl: z.string().url().optional().nullable()
});

function parseDate(dateStr) {
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) throw new Error("Invalid date");
  return d;
}

router.get("/", async (req, res) => {
  try {
    const {
      search = "",
      author = "",
      sort = "date",
      order = "desc",
      page = "1",
      limit = "6"
    } = req.query;

    const pageNum = Math.max(1, parseInt(page, 10) || 1);
    const limitNum = Math.min(50, Math.max(1, parseInt(limit, 10) || 6));
    const skip = (pageNum - 1) * limitNum;

    const where = {
      AND: [
        search
          ? {
              OR: [
                { title: { contains: String(search), mode: "insensitive" } },
                { content: { contains: String(search), mode: "insensitive" } },
                { author: { contains: String(search), mode: "insensitive" } }
              ]
            }
          : {},
        author
          ? { author: { contains: String(author), mode: "insensitive" } }
          : {}
      ]
    };

    const [total, items] = await Promise.all([
      prisma.post.count({ where }),
      prisma.post.findMany({
        where,
        orderBy: { [String(sort)]: String(order) === "asc" ? "asc" : "desc" },
        skip,
        take: limitNum
      })
    ]);

    res.json({
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum),
      items
    });
  } catch (e) {
    res.status(400).json({ error: e.message || "Failed to fetch posts" });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const post = await prisma.post.findUnique({ where: { id: req.params.id } });
    if (!post) return res.status(404).json({ error: "Not found" });
    res.json(post);
  } catch (e) {
    res.status(400).json({ error: e.message || "Failed" });
  }
});

router.post("/", async (req, res) => {
  try {
    const parsed = PostSchema.parse(req.body);
    const created = await prisma.post.create({
      data: {
        title: parsed.title,
        content: parsed.content,
        author: parsed.author,
        date: parseDate(parsed.date),
        imageUrl: parsed.imageUrl ?? null
      }
    });
    res.status(201).json(created);
  } catch (e) {
    res.status(400).json({ error: e.message || "Failed to create post" });
  }
});

router.put("/:id", async (req, res) => {
  try {
    const parsed = PostSchema.parse(req.body);
    const updated = await prisma.post.update({
      where: { id: req.params.id },
      data: {
        title: parsed.title,
        content: parsed.content,
        author: parsed.author,
        date: parseDate(parsed.date),
        imageUrl: parsed.imageUrl ?? null
      }
    });
    res.json(updated);
  } catch (e) {
    res.status(400).json({ error: e.message || "Failed to update post" });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await prisma.post.delete({ where: { id: req.params.id } });
    res.json({ ok: true });
  } catch (e) {
    res.status(400).json({ error: e.message || "Failed to delete post" });
  }
});

export default router;

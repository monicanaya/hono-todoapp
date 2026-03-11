import { Hono } from "hono";
import { prisma } from "../../utils/prisma.js";
import type { Todo } from "../../generated/client.js";
import { todo } from "node:test";

export const todoRouter = new Hono();

todoRouter.get("/", async (c) => {
  const todos = await prisma.todo.findMany();

  return c.json({
    success: true,
    data: todos,
  });
});

todoRouter.post("/", async (c) => {
  try {
    const body = await c.req.json();
    console.log(body);

    if (!body.title || typeof body.title !== "string") {
      return c.json({ success: false, message: "Title harus diisi" }, 400);
    }

    if (body.title.trim().length === 0) {
      return c.json(
        { success: false, message: "please fill in the title" },
        400,
      );
    }

    const todo = await prisma.todo.create({
      data: {
        title: body.title,
        content: body.content,
        completed: body.completed,
        createdAt: body.createdAt,
      },
    });

    return c.json(
      {
        success: true,
        message: "Todo successfully created",
        data: todo,
      },
      201,
    );
  } catch (error) {
    return c.json(
      {
        success: false,
        message: "Format JSON tidak valid",
      },
      400,
    );
  }
});

todoRouter.post("/hoho", async (c) => {
  const body = await c.req.json();
  console.log(body);
  const title = "title";
  console.log(body.title);
  console.log(body.message);
  console.log(body.authorName);

  return c.json({
    success: true,
    message: "This is a new todo endpoint",
    data: {
      title: body.title,
      content: body.content,
    },
  });
});

todoRouter.get("/:todoId", async (c) => {
  const todoId = parseInt(c.req.param("todoId"));
  const todo = await prisma.todo.findUnique({
    where: {
      id: todoId,
    },
  });

  console.log(todo);

  if (!todo) {
    return c.json(
      {
        success: false,
        message: "todo tidak ditemukan",
      },
      404,
    );
  }
  return c.json({
    success: true,
    data: todo,
  });
});

todoRouter.patch("/:todoId", async (c) => {
  try {
    const todoId = parseInt(c.req.param("todoId"));
  const body = await c.req.json();

  console.log(body);

  const updatedTodo = await prisma.todo.update({
    where: {
      id: todoId,
    },
    data: body,
  });

  return c.json({
    success: true,
    data: updatedTodo
  });
  } catch (error) {
    console.error(error)
    return c.json(
      {
        success: false,
        message: "Gagal update todo",
      },
      400,
    );
  }
}); 

todoRouter.delete("/:todoId", async (c) => {
  try {
  const todoId = parseInt(c.req.param("todoId"));
 

  const deletedTodo = await prisma.todo.delete({
    where: {
      id: todoId,
    },
  });

  return c.json({
    success: true, 
    data: deletedTodo
  }); 
}
  catch (error) {
    console.error(error)
    return c.json(
      {
        success: false,
        message: 'todo gagal di delete'
      },
      400
    );
  }
  });


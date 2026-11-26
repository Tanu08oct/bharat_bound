"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

type Item = { id: number; name: string };

export default function ItemsClient() {
  const [items, setItems] = useState<Item[]>([]);
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editName, setEditName] = useState("");

  async function load() {
    const { data } = await supabase
      .from("items")
      .select("*")
      .order("created_at", { ascending: false });
    setItems(data ?? []);
  }

  useEffect(() => {
    let active = true;

    async function fetchItems() {
      const { data } = await supabase
        .from("items")
        .select("*")
        .order("created_at", { ascending: false });
      if (active) setItems(data ?? []);
    }

    void fetchItems();
    return () => {
      active = false;
    };
  }, []);

  async function handleAdd() {
    if (!name.trim()) return;
    const { error } = await supabase.from("items").insert({ name });
    if (error) return alert(error.message);
    setName("");
    load();
  }

  async function handleDelete(id: number) {
    if (!confirm("Delete this item?")) return;
    const { error } = await supabase.from("items").delete().eq("id", id);
    if (error) return alert(error.message);
    load();
  }

  function startEdit(item: Item) {
    setEditingId(item.id);
    setEditName(item.name);
  }

  async function handleSave(id: number) {
    if (!editName.trim()) return;
    const { error } = await supabase
      .from("items")
      .update({ name: editName })
      .eq("id", id);
    if (error) return alert(error.message);
    setEditingId(null);
    load();
  }

  return (
    <div>
      <div className="flex gap-2 mb-4">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="New item"
          className="border px-2 py-1"
        />
        <button onClick={handleAdd} className="bg-black text-white px-3 py-1">
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-2">
            {editingId === item.id ? (
              <>
                <input
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="border px-2 py-1"
                  autoFocus
                />
                <button
                  onClick={() => handleSave(item.id)}
                  className="bg-green-600 text-white px-2 py-1"
                >
                  Save
                </button>
                <button
                  onClick={() => setEditingId(null)}
                  className="bg-gray-400 text-white px-2 py-1"
                >
                  Cancel
                </button>
              </>
            ) : (
              <>
                <span className="w-48">{item.name}</span>
                <button
                  onClick={() => startEdit(item)}
                  className="bg-blue-600 text-white px-2 py-1"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  className="bg-red-600 text-white px-2 py-1"
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
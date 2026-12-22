import React, { useEffect, useState } from "react";

function Button({ variant, ...props }: React.ComponentPropsWithoutRef<"button"> & { variant: "primary" }) {
  return <button type="button" data-variant={variant} {...props} />;
}

type Props = {
  title: string;
  items: { id: number; label: string; done?: boolean }[];
  onSelect?: (id: number) => void;
};

export function TodoList({ title, items, onSelect }: Props) {
  const [filter, setFilter] = useState<"all" | "done">("all");

  useEffect(() => {
    document.title = `${title} (${items.length})`;
  }, [title, items.length]);

  const visible = filter === "done" ? items.filter((item) => item.done) : items;

  return (
    <section className="todo-list" aria-label={title}>
      {/* JSX comment */}
      <h2 style={{ color: "rebeccapurple", fontSize: 16 }}>{title}</h2>
      <ul>
        {visible.map(({ id, label, done }) => (
          <li key={id} data-done={done} onClick={() => onSelect?.(id)}>
            {done ? <s>{label}</s> : label}
          </li>
        ))}
      </ul>
      <Button variant="primary" disabled={!items.length} onClick={() => setFilter("done")}>
        Show done &amp; hide the rest
      </Button>
      <>
        <input type="checkbox" checked readOnly />
        <br />
      </>
    </section>
  );
}

export default TodoList;

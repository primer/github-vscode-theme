package com.example.fixtures;

import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.function.Function;
import java.util.regex.Pattern;

/**
 * Javadoc comment.
 *
 * @param <T> the item type
 */
@SuppressWarnings("unchecked")
public final class Inventory<T extends Comparable<T>> implements Iterable<T> {
    public static final int MAX_ITEMS = 1_000;
    private static final Pattern SKU = Pattern.compile("^[A-Z]{3}-\\d+$");

    private final List<T> items = new ArrayList<>();
    private transient volatile int modifications = 0;

    public enum Status { ACTIVE, ARCHIVED }

    public record Entry(String name, double price) {}

    public sealed interface Shape permits Circle, Square {}
    public record Circle(double radius) implements Shape {}
    public record Square(double side) implements Shape {}

    public Inventory(T... initial) {
        for (T item : initial) {
            add(item);
        }
    }

    public synchronized boolean add(T item) {
        if (item == null || items.size() >= MAX_ITEMS) {
            throw new IllegalArgumentException("Cannot add item: " + item);
        }
        modifications++;
        return items.add(item);
    }

    public <R> List<R> map(Function<? super T, R> mapper) {
        return items.stream().map(mapper).toList();
    }

    public Optional<T> max() {
        return items.stream().max(T::compareTo);
    }

    static double area(Shape shape) {
        return switch (shape) {
            case Circle c -> Math.PI * c.radius() * c.radius();
            case Square s -> s.side() * s.side();
        };
    }

    @Override
    public java.util.Iterator<T> iterator() {
        return items.iterator();
    }

    public static void main(String[] args) throws Exception {
        var inventory = new Inventory<>("b", "a", "c");
        long big = 0x1FL + 0b1010 + 017 + 1_000L;
        float ratio = 3.14f;
        char letter = 'x';
        boolean valid = SKU.matcher("ABC-123").matches() && !false;
        String text = """
            Text block with "quotes"
            and\ttabs
            """;

        try {
            System.out.printf("%s %d %.2f %c %b%n", inventory.max().orElse(null), big, ratio, letter, valid);
        } catch (RuntimeException e) {
            System.err.println(e.getMessage());
        } finally {
            System.out.println(text instanceof String s ? s.strip() : "");
        }
    }
}

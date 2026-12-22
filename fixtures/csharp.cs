using System;
using System.Collections.Generic;
using System.Linq;
using System.Text.RegularExpressions;
using System.Threading.Tasks;

namespace Fixtures;

/// <summary>XML doc comment.</summary>
public enum Status { Active = 1, Archived }

public record Product(string Name, decimal Price, Status Status = Status.Active);

public interface IRepository<T> where T : class
{
    Task<T?> FindAsync(int id);
    IEnumerable<T> All { get; }
}

[Serializable]
public sealed class ProductRepository : IRepository<Product>, IDisposable
{
    private const int MaxItems = 1_000;
    private static readonly Regex Sku = new(@"^[A-Z]{3}-\d+$", RegexOptions.Compiled);
    private readonly Dictionary<int, Product> _items = new();

    public event EventHandler<Product>? Added;
    public IEnumerable<Product> All => _items.Values;
    public int Count { get; private set; }

    public void Add(int id, Product product)
    {
        if (_items.Count >= MaxItems)
            throw new InvalidOperationException($"Repository is full ({MaxItems} items)");

        _items[id] = product ?? throw new ArgumentNullException(nameof(product));
        Count++;
        Added?.Invoke(this, product);
    }

    public async Task<Product?> FindAsync(int id)
    {
        await Task.Delay(10);
        return _items.TryGetValue(id, out var product) ? product : null;
    }

    public static string Describe(object value) => value switch
    {
        null => "null",
        int n when n > 0 => $"positive {n:N0}",
        Product { Price: > 100m } p => $"expensive {p.Name}",
        string s => s.Length.ToString(),
        _ => "unknown",
    };

    public void Dispose() => _items.Clear();

    public static async Task Main(string[] args)
    {
        using var repo = new ProductRepository();
        repo.Added += (_, p) => Console.WriteLine($"Added {p.Name}");
        repo.Add(1, new Product("Hammer", 12.5m));

        var cheap = from p in repo.All where p.Price < 20 orderby p.Name select p.Name;
        var found = await repo.FindAsync(1);
        var verbatim = @"C:\path\to\file";
        char letter = 'x';
        double values = 0x1F + 0b1010 + 3.14e2 + 1_000L;
        bool valid = Sku.IsMatch("ABC-123") && found is not null;

        Console.WriteLine(string.Join(", ", cheap) + verbatim + letter + values + valid);
    }
}

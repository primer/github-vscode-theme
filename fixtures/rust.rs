//! Crate-level doc comment.
use std::collections::HashMap;
use std::fmt::{self, Display};

/// Maximum number of items.
pub const MAX_ITEMS: usize = 1_024;
static GREETING: &str = "Hello\t\"world\"\n";

#[derive(Debug, Clone, PartialEq)]
pub enum Shape {
    Circle { radius: f64 },
    Rect(f64, f64),
    Empty,
}

pub trait Area {
    fn area(&self) -> f64;
    fn describe(&self) -> String where Self: fmt::Debug {
        format!("{:?} has area {:.2}", self, self.area())
    }
}

impl Area for Shape {
    fn area(&self) -> f64 {
        match self {
            Shape::Circle { radius } => std::f64::consts::PI * radius * radius,
            Shape::Rect(w, h) if *w > 0.0 => w * h,
            _ => 0.0,
        }
    }
}

pub struct Inventory<'a, T: Display> {
    name: &'a str,
    items: Vec<T>,
    counts: HashMap<String, u32>,
}

impl<'a, T: Display + Clone> Inventory<'a, T> {
    pub fn new(name: &'a str) -> Self {
        Self { name, items: Vec::new(), counts: HashMap::new() }
    }

    pub fn add(&mut self, item: T) -> Result<(), String> {
        if self.items.len() >= MAX_ITEMS {
            return Err(format!("{} is full", self.name));
        }
        *self.counts.entry(item.to_string()).or_insert(0) += 1;
        self.items.push(item);
        Ok(())
    }
}

macro_rules! square {
    ($x:expr) => {
        $x * $x
    };
}

fn main() -> Result<(), Box<dyn std::error::Error>> {
    let mut inventory = Inventory::new("tools");
    inventory.add("hammer")?;

    let shapes = vec![Shape::Circle { radius: 1.5 }, Shape::Rect(2.0, 3.0), Shape::Empty];
    let total: f64 = shapes.iter().map(|s| s.area()).sum();
    let bytes = b"raw\x00bytes";
    let raw = r#"raw "string""#;
    let ch = 'x';

    for (i, shape) in shapes.iter().enumerate() {
        println!("{i}: {}", shape.describe());
    }

    let value = loop {
        break square!(7) as u64 + 0xff + 0b1010 + 0o17;
    };

    unsafe {
        let ptr = &value as *const u64;
        println!("{GREETING} {total} {value} {:?} {raw} {ch} {}", bytes, *ptr);
    }
    Ok(())
}

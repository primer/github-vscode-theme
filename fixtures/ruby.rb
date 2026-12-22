# frozen_string_literal: true

require "json"
require_relative "helpers"

module Inventory
  VERSION = "1.0.0"
  PATTERN = /\A(?<sku>[A-Z]{3})-(\d+)\z/i

  class Item < Struct.new(:name, :price)
    include Comparable
    attr_reader :tags

    @@count = 0

    def initialize(name, price = 0.0, *tags, **options, &block)
      super(name, price)
      @tags = tags.map(&:to_sym)
      @options = { taxable: true }.merge(options)
      @@count += 1
      instance_eval(&block) if block_given?
    end

    def <=>(other)
      price <=> other.price
    end

    def to_s = "#{name} ($#{format('%.2f', price)})"

    def self.count
      @@count
    end

    private

    def taxable?
      @options.fetch(:taxable, false)
    end
  end
end

items = [
  Inventory::Item.new("Hammer", 12.5, "tools"),
  Inventory::Item.new("Nail", 0.1) { puts "created #{name}" },
]

items.each_with_index do |item, index|
  puts "#{index}: #{item}" unless item.price.zero?
end

expensive = items.select { |item| item.price > 10 }.sort.reverse
symbols = %i[alpha beta gamma]
words = %w[one two three]
heredoc = <<~TEXT
  Total: #{items.sum(&:price)}
  Count: #{Inventory::Item.count}
TEXT

case "ABC-123"
when Inventory::PATTERN then puts $~[:sku]
when nil, "" then puts "empty"
else puts "unknown"
end

begin
  data = JSON.parse('{"ok": true}', symbolize_names: true)
  raise ArgumentError, "not ok" unless data[:ok]
rescue JSON::ParserError, ArgumentError => e
  warn e.message
ensure
  puts [expensive, symbols, words, heredoc, 1_000, 0x1f, 3.14, nil, true].inspect
end

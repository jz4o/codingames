# Auto-generated code below aims at helping you parse
# the standard input according to the problem statement.

w, h = gets.split.map(&:to_i)
rows = []
h.times do
  row = gets.chomp
  rows << row
end

# Write an answer using puts
# To debug: STDERR.puts "Debug messages..."

class Cell
  attr_reader :y, :x, :v

  OBJECT = '#'.freeze
  EMPTY = '.'.freeze

  def initialize(y, x, v)
    @y = y
    @x = x
    @v = v
  end

  def empty?
    @v == EMPTY
  end

  def fill!
    @v = OBJECT
  end
end

grid = rows.map.with_index do |row, row_index|
  row.chars.map.with_index do |value, column_index|
    Cell.new row_index, column_index, value
  end
end
def grid.get_around_cells(cell)
  h = size
  w = first.size

  [
    self[[cell.y - 1, 0].max][cell.x],
    self[cell.y][[cell.x - 1, 0].max],
    self[cell.y][[cell.x + 1, w - 1].min],
    self[[cell.y + 1, h - 1].min][cell.x]
  ]
end

fill_target_boundary_cells = grid.flatten.filter do |cell|
  cell.empty? && ([0, h - 1].include?(cell.y) || [0, w - 1].include?(cell.x))
end
while target_boundary_cell = fill_target_boundary_cells.pop
  next unless target_boundary_cell.empty?

  target_boundary_cell.fill!

  around_empty_cells = grid.get_around_cells(target_boundary_cell).filter(&:empty?)
  fill_target_boundary_cells.concat around_empty_cells
end

hole_count = 0
empty_cells = grid.flatten.filter(&:empty?)
while empty_cell = empty_cells.pop
  next unless empty_cell.empty?

  hole_count += 1

  empty_cell.fill!

  fill_target_hole_cells = grid.get_around_cells(empty_cell).filter(&:empty?)
  while target_hole_cell = fill_target_hole_cells.pop
    next unless target_hole_cell.empty?

    target_hole_cell.fill!

    around_empty_cells = grid.get_around_cells(target_hole_cell).filter(&:empty?)
    fill_target_hole_cells.concat around_empty_cells
  end
end

result = hole_count

# puts "answer"
puts result

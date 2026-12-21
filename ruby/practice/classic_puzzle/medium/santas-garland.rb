# Auto-generated code below aims at helping you parse
# the standard input according to the problem statement.

_n, m = gets.split.map(&:to_i)
s, e = gets.split.map(&:to_i)
input_rows = []
m.times do
  a, b, t = gets.split.map(&:to_i)
  input_rows << [a, b, t]
end

# Write an answer using puts
# To debug: STDERR.puts "Debug messages..."

Path = Struct.new :nodes, :min_burn_step

wires = {}
wires.default = {}
input_rows.each do |a, b, t|
  wires[a] = {} unless wires.key? a
  wires[b] = {} unless wires.key? b

  wires[a][b] = t
  wires[b][a] = t
end

temp_paths = [Path.new([s], Float::INFINITY)]
valid_path = nil
while valid_path.nil? && temp_path = temp_paths.shift
  current_nodes = temp_path.nodes

  wires[current_nodes.last].each do |next_node, burn_step|
    next if current_nodes.include? next_node

    next_min_burn_step = [current_nodes.size + burn_step, temp_path.min_burn_step].min
    next_nodes = current_nodes + [next_node]
    if next_node == e
      next if next_min_burn_step <= next_nodes.size - 1

      valid_path = Path.new(next_nodes, next_min_burn_step)
      break
    else
      next if next_min_burn_step <= next_nodes.size

      temp_paths << Path.new(next_nodes, next_min_burn_step)
    end
  end
end

result = valid_path.nil? ? 'IMPOSSIBLE' : valid_path.nodes.size - 1

# puts "42"
puts result

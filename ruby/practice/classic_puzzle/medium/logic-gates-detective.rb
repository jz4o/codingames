# Auto-generated code below aims at helping you parse
# the standard input according to the problem statement.

input = gets.chomp
output = gets.chomp
n = gets.to_i
rows = []
n.times do
  row = gets.chomp
  rows << row
end

# Write an answer using puts
# To debug: STDERR.puts "Debug messages..."

class Rule
  def initialize(node_a, operation, node_b, node_c)
    @node_a = node_a
    @operation = operation
    @node_b = node_b
    @node_c = node_c
  end

  def deduce(node_values)
    case @operation
    when 'or'
      deduce_or node_values
    when 'xor'
      deduce_xor node_values
    when 'and'
      deduce_and node_values
    else
      raise 'unknown operation'
    end
  end

  def fix?(node_values)
    [@node_a, @node_b, @node_c].all? { |node| node_values.key? node }
  end

  private

  def deduce_or(node_values)
    a = node_values[@node_a]
    b = node_values[@node_b]
    c = node_values[@node_c]

    c = 1 if a == 1
    c = 1 if b == 1
    if c == 0
      a = 0
      b = 0
    end
    c = a | b if a && b
    b = 1 if a == 0 && c == 1
    a = 1 if b == 0 && c == 1

    result = {}
    result[@node_a] = a unless a.nil?
    result[@node_b] = b unless b.nil?
    result[@node_c] = c unless c.nil?

    result
  end

  def deduce_xor(node_values)
    a = node_values[@node_a]
    b = node_values[@node_b]
    c = node_values[@node_c]

    c = a ^ b if a && b
    b = a ^ c if a && c
    a = b ^ c if b && c

    result = {}
    result[@node_a] = a unless a.nil?
    result[@node_b] = b unless b.nil?
    result[@node_c] = c unless c.nil?

    result
  end

  def deduce_and(node_values)
    a = node_values[@node_a]
    b = node_values[@node_b]
    c = node_values[@node_c]

    c = 0 if a == 0
    c = 0 if b == 0
    if c == 1
      a = 1
      b = 1
    end
    c = a & b if a && b
    b = 0 if a == 1 && c == 0
    a = 0 if b == 1 && c == 0

    result = {}
    result[@node_a] = a unless a.nil?
    result[@node_b] = b unless b.nil?
    result[@node_c] = c unless c.nil?

    result
  end
end

observations = input.split.to_h { |v| v.split ':' }
observations.transform_values!(&:to_i)

expected_nodes = output.split

rules = rows.map do |row|
  node_a, operation, node_b, _, node_c = row.split

  Rule.new node_a, operation, node_b, node_c
end

unknown_nodes = expected_nodes.dup
undetermined_rules = rules.dup
while unknown_nodes.any?
  undetermined_rules.each do |rule|
    datermined_nodes = rule.deduce observations
    observations.merge! datermined_nodes
  end

  undetermined_rules.delete_if { |rule| rule.fix? observations }
  unknown_nodes.delete_if { |node| observations.key? node }
end

result = expected_nodes.map { |node| observations[node] }.join

# puts "answer"
puts result

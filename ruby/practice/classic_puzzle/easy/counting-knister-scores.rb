# Compute the total score of a full Knister scorecard.

input_rows = []
5.times do
  inputs = gets.split
  input_row = []
  5.times do |j|
    # value: a number on the scorecard, from 2 to 12
    value = inputs[j].to_i
    input_row << value
  end
  input_rows << input_row
end

# Write an answer using puts
# To debug: STDERR.puts "Debug messages..."

def get_score(numbers)
  min_number = numbers.min
  is_straight = numbers.map { |n| n - min_number }.sort == [0, 1, 2, 3, 4]

  counts = numbers.uniq.map { |n| numbers.count n }

  return 12 if is_straight && !numbers.include?(7)
  return 10 if counts.max == 5
  return 8 if is_straight && numbers.include?(7)
  return 8 if counts.sort == [2, 3]
  return 6 if counts.max == 4
  return 3 if counts.max == 3
  return 3 if counts.sort == [1, 2, 2]
  return 1 if counts.include? 2

  0
end

grid = input_rows

lines = []
lines.concat grid.map(&:to_a)
lines.concat grid.transpose.map(&:to_a)
lines.concat(Array.new(2) { grid.map.with_index { |row, index| row[index] } })
lines.concat(Array.new(2) { grid.map.with_index(1) { |row, index| row[-index] } })

scores = lines.map { |line| get_score line }

result = scores.sum.to_s

# puts "answer" # The total score of the scorecard
puts result

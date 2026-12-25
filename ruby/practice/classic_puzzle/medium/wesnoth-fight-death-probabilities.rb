# Auto-generated code below aims at helping you parse
# the standard input according to the problem statement.

name0, hp0, blows0, to_hit0, damage0 = gets.split
hp0 = hp0.to_i
blows0 = blows0.to_i
to_hit0 = to_hit0.to_i
damage0 = damage0.to_i
name1, hp1, blows1, to_hit1, damage1 = gets.split
hp1 = hp1.to_i
blows1 = blows1.to_i
to_hit1 = to_hit1.to_i
damage1 = damage1.to_i

# Write an answer using puts
# To debug: STDERR.puts "Debug messages..."

Unit = Struct.new :name, :hp, :blows, :to_hit, :damage
HpSituation = Struct.new :percent, :attacker, :defender

attacker = Unit.new name0, hp0, blows0, to_hit0, damage0
defender = Unit.new name1, hp1, blows1, to_hit1, damage1

attack_unit_symbols = []
[attacker.blows, defender.blows].max.times do |i|
  attack_unit_symbols << :attacker if i < attacker.blows
  attack_unit_symbols << :defender if i < defender.blows
end

hp_situations = [HpSituation.new(Rational(1), attacker.hp, defender.hp)]
result_hp_situations = []
attack_unit_symbols.each do |attack_unit_symbol|
  attacker_attack = attack_unit_symbol == :attacker
  attack_unit = attacker_attack ? attacker : defender

  next_hp_situations = []
  hp_situations.each do |hp_situation|
    # miss
    percent_if_miss = hp_situation.percent * Rational(100 - attack_unit.to_hit, 100)
    next_hp_situations << HpSituation.new(percent_if_miss, hp_situation.attacker, hp_situation.defender)

    # hit
    percent_if_hit = hp_situation.percent * Rational(attack_unit.to_hit, 100)
    next_hp_situation =
      if attacker_attack
        HpSituation.new percent_if_hit, hp_situation.attacker, hp_situation.defender - attack_unit.damage
      else
        HpSituation.new percent_if_hit, hp_situation.attacker - attack_unit.damage, hp_situation.defender
      end

    if next_hp_situation.attacker <= 0 || next_hp_situation.defender <= 0
      result_hp_situations << next_hp_situation
    else
      next_hp_situations << next_hp_situation
    end
  end
  hp_situations = next_hp_situations
end
result_hp_situations.concat hp_situations

attacker_probability = (result_hp_situations.filter { |hs| hs.attacker <= 0 }.sum(&:percent) * 100).round
defender_probability = (result_hp_situations.filter { |hs| hs.defender <= 0 }.sum(&:percent) * 100).round

result = "#{attacker_probability} #{defender_probability}"

# puts "50 50"
puts result

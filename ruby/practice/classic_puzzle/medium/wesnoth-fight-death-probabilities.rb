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
FightSituation = Struct.new :percent, :attacker, :defender

attacker = Unit.new name0, hp0, blows0, to_hit0, damage0
defender = Unit.new name1, hp1, blows1, to_hit1, damage1

attack_unit_symbols = []
[attacker.blows, defender.blows].max.times do |i|
  attack_unit_symbols << :attacker if i < attacker.blows
  attack_unit_symbols << :defender if i < defender.blows
end

fight_situations = [FightSituation.new(Rational(1), attacker, defender)]
result_fight_situations = []
attack_unit_symbols.each do |attack_unit_symbol|
  next_fight_situations = []
  fight_situations.each do |fight_situation|
    attacker_attack = attack_unit_symbol == :attacker
    attack_unit = (attacker_attack ? fight_situation.attacker : fight_situation.defender).dup
    defence_unit = (attacker_attack ? fight_situation.defender : fight_situation.attacker).dup

    # miss
    percent_if_miss = fight_situation.percent * Rational(100 - attack_unit.to_hit, 100.0)
    next_fight_situations << FightSituation.new(percent_if_miss, fight_situation.attacker, fight_situation.defender)

    # hit
    percent_if_hit = fight_situation.percent * Rational(attack_unit.to_hit, 100.0)
    defence_unit.hp -= attack_unit.damage

    next_fight_situation =
      if attacker_attack
        FightSituation.new percent_if_hit, attack_unit, defence_unit
      else
        FightSituation.new percent_if_hit, defence_unit, attack_unit
      end

    if defence_unit.hp <= 0
      result_fight_situations << next_fight_situation
    else
      next_fight_situations << next_fight_situation
    end
  end

  fight_situations = next_fight_situations
end
result_fight_situations.concat fight_situations

attacker_probability = (result_fight_situations.filter { |fs| fs.attacker.hp <= 0 }.sum(&:percent) * 100).round
defender_probability = (result_fight_situations.filter { |fs| fs.defender.hp <= 0 }.sum(&:percent) * 100).round

result = "#{attacker_probability} #{defender_probability}"

# puts "50 50"
puts result

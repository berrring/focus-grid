require 'date'

class HabitStore
  attr_reader :habits, :history

  def initialize
    @habits = [
      { id: 1, name: 'Deep work session (90m)', cat: 'Build', done: false },
      { id: 2, name: 'Ship one clean commit', cat: 'Build', done: false },
      { id: 3, name: 'Read 20 pages', cat: 'Study', done: false },
    ]
    @history = {}
    @next_id = 4
  end

  def add(name, cat = 'Build')
    clean = name.to_s.strip
    raise ArgumentError, 'Habit name required' if clean.empty?

    item = { id: @next_id, name: clean, cat: cat.to_s.strip.empty? ? 'Build' : cat, done: false }
    @next_id += 1
    @habits << item
    item
  end

  def checkin(id, date_key = Date.today.iso8601)
    item = @habits.find { |h| h[:id] == id.to_i }
    return nil unless item

    item[:done] = !item[:done]
    ratio = @habits.empty? ? 0.0 : @habits.count { |h| h[:done] }.to_f / @habits.size
    @history[date_key] = (ratio * 4).round
    item
  end

  def streak(today = Date.today)
    count = 0
    cursor = today
    while @history[cursor.iso8601].to_i > 0
      count += 1
      cursor -= 1
    end
    count
  end
end

require 'minitest/autorun'
require_relative '../lib/habit_store'

class HabitStoreTest < Minitest::Test
  def test_checkin_updates_heatmap_and_streak
    store = HabitStore.new
    today = Date.new(2026, 12, 30)
    refute_nil store.checkin(1, (today - 1).iso8601)
    refute_nil store.checkin(2, today.iso8601)
    assert_equal 2, store.streak(today)
  end

  def test_add_rejects_blank_name
    store = HabitStore.new
    assert_raises(ArgumentError) { store.add('   ') }
  end
end

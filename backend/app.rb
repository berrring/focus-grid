require 'json'
require 'sinatra'
require_relative 'lib/habit_store'

set :port, ENV.fetch('PORT', 8088).to_i
set :bind, '0.0.0.0'

STORE = HabitStore.new

before do
  content_type :json
  headers 'Access-Control-Allow-Origin' => '*',
          'Access-Control-Allow-Methods' => 'GET, POST, OPTIONS',
          'Access-Control-Allow-Headers' => 'Content-Type'
end

options '*' do
  200
end

get '/api/health' do
  { service: 'focus-ruby-sinatra', status: 'ok' }.to_json
end

get '/api/habits' do
  { habits: STORE.habits, streak: STORE.streak }.to_json
end

post '/api/habits' do
  payload = JSON.parse(request.body.read)
  item = STORE.add(payload['name'], payload['cat'] || 'Build')
  status 201
  item.to_json
rescue ArgumentError => e
  status 400
  { error: e.message }.to_json
end

post '/api/checkin' do
  payload = JSON.parse(request.body.read)
  item = STORE.checkin(payload['id'], payload['date'] || Date.today.iso8601)
  halt 404, { error: 'not found' }.to_json unless item
  { habit: item, streak: STORE.streak }.to_json
end

get '/api/heatmap' do
  { history: STORE.history, streak: STORE.streak }.to_json
end

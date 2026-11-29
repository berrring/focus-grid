FROM ruby:3.3-alpine
WORKDIR /app
COPY Gemfile .
RUN bundle install
COPY app.rb .
COPY lib ./lib
EXPOSE 8088
CMD ["ruby", "app.rb"]

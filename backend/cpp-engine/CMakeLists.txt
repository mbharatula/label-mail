cmake_minimum_required(VERSION 3.20)

project(email_rule_engine)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

add_executable(email_engine
    src/main.cpp
    src/rule_matcher.cpp
)

target_include_directories(email_engine
    PRIVATE
        include
        third_party
)
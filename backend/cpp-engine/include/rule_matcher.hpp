#ifndef RULE_MATCHER_HPP
#define RULE_MATCHER_HPP

#include <string>
#include <json.hpp>
#include <vector>

using json = nlohmann::json;

class RuleMatcher {
private:
    bool conditionMatches(const json& email,const json& condition);
    std::string toLower(const std::string& text);

public:
    RuleMatcher() = default;

    std::vector<std::string> match(const json& email,const json& rules);
};

#endif
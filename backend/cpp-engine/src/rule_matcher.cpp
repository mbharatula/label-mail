#include "rule_matcher.hpp"
#include <algorithm>
#include <cctype>
#include <regex>

std::string RuleMatcher::toLower(const std::string& text) {

    std::string result = text;

    std::transform(
        result.begin(),
        result.end(),
        result.begin(),
        [](unsigned char c) {
            return std::tolower(c);
        }
    );

    return result;
}

bool RuleMatcher::conditionMatches(const json& email,const json& condition) {

    if (!condition.contains("field") ||
        !condition.contains("operator") ||
        !condition.contains("value")) {

        return false;
    }

    std::string field = condition["field"];
    std::string op = condition["operator"];

    if (!email.contains(field)) {
        return false;
    }

    if (field == "has_attachment") {

        if (op != "equals" || !condition["value"].is_boolean()) {
            return false;
        }

        bool emailValue = email[field];
        bool expectedValue = condition["value"];

        return emailValue == expectedValue;
    }

    // String-based fields
    std::string value = condition["value"];
    std::string emailValue = email[field];

    std::string normalizedEmailValue = toLower(emailValue);
    std::string normalizedValue = toLower(value);

    if (op == "contains") {
        return normalizedEmailValue.find(normalizedValue)
            != std::string::npos;
    }

    if (op == "equals") {
        return normalizedEmailValue == normalizedValue;
    }

    if (op == "starts_with") {
        return normalizedEmailValue.rfind(normalizedValue, 0) == 0;
    }

    if (op == "ends_with") {

        if (normalizedValue.size() > normalizedEmailValue.size()) {
            return false;
        }

        return normalizedEmailValue.compare(
            normalizedEmailValue.size() - normalizedValue.size(),
            normalizedValue.size(),
            normalizedValue
        ) == 0;
    }

    if (op == "regex") {

        try {

            std::regex pattern(
                value,
                std::regex_constants::icase
            );

            return std::regex_search(
                emailValue,
                pattern
            );

        } catch (const std::regex_error&) {

            return false;
        }
    }

    return false;
}

std::vector<std::string> RuleMatcher::match(const json& email, const json& rules) {

    std::vector<std::string> categories;

    if (!rules.contains("rules") ||
        !rules["rules"].is_array()) {

        return categories;
    }

    for (const auto& rule : rules["rules"]) {

        if (!rule.contains("category") ||
            !rule.contains("conditions") ||
            !rule["conditions"].is_array()) {

            continue;
        }

        std::string logic = rule.value("logic", "AND");

        bool ruleMatched = (logic == "AND");

        for (const auto& condition : rule["conditions"]) {

            bool conditionMatched =
                conditionMatches(email, condition);

            if (logic == "AND") {

                if (!conditionMatched) {
                    ruleMatched = false;
                    break;
                }

            } else if (logic == "OR") {

                if (conditionMatched) {
                    ruleMatched = true;
                    break;
                }

            } else {

                ruleMatched = false;
                break;
            }
        }

        if (ruleMatched) {
            categories.push_back(rule["category"]);
        }
    }

    return categories;
}
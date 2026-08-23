#include <iostream>
#include <fstream>
#include <json.hpp>

#include "rule_matcher.hpp"

using json = nlohmann::json;

int main() {

    json email = {
        {"sender", "orders@amazon.in"},
        {"subject", "Your order has shipped"},
        {"has_attachment", true}
    };

    std::ifstream rulesFile("../rules/rules.json");

    if (!rulesFile.is_open()) {
        std::cerr << "Failed to open rules.json\n";
        return 1;
    }

    json rules;
    rulesFile >> rules;

    RuleMatcher matcher;

    std::vector<std::string> categories =
        matcher.match(email, rules);

    if (categories.empty()) {

        std::cout << "No category matched.\n";

    } else {

        std::cout << "Categories:\n";

        for (const auto& category : categories) {
            std::cout << "- " << category << '\n';
        }
    }

    return 0;
}
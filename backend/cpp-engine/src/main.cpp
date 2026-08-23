#include <iostream>
#include <json.hpp>

#include "rule_matcher.hpp"

using json = nlohmann::json;

int main() {

    try {

        json request;
        std::cin >> request;

        if (!request.contains("email") ||
            !request.contains("rules")) {

            json response = {
                {"matched", false},
                {"categories", json::array()},
                {"error", "Request must contain email and rules"}
            };

            std::cout << response.dump() << '\n';

            return 1;
        }

        const json& email = request["email"];
        const json& rules = request["rules"];

        RuleMatcher matcher;

        std::vector<std::string> categories =
            matcher.match(email, rules);

        json response = {
            {"matched", !categories.empty()},
            {"categories", categories}
        };

        std::cout << response.dump() << '\n';

    } catch (const json::parse_error&) {

        json response = {
            {"matched", false},
            {"categories", json::array()},
            {"error", "Invalid JSON input"}
        };

        std::cout << response.dump() << '\n';

        return 1;
    }

    return 0;
}
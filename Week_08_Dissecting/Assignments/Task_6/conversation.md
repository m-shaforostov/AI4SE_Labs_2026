me:
Based on your configuration, coding assistants are capable of spawning subagents, and collecting their output. For example, if you want to save tokens but get very good results, it is often enough to let a powerful model like Claude perform orchestration, but delegate large volumes of work into smaller, cheaper models (assuming that your environment features such range of models).

how do I configure the chat so you can do this?




Codex:
**This Codex chat already supports subagents.** Just ask explicitly. For your assignment, send this from a chat opened in the Week 08 folder:

> Spawn two subagents in parallel. Have one read `AGENTS.md` and the other read `Assignments/AGENTS.md`. Ask each for a one-sentence summary. Wait for both, then report their results. Keep the files unchanged.

That gives you a chat transcript showing the delegation and the collected results. [Codex subagents](https://learn.chatgpt.com/docs/agent-configuration/subagents)

If you want a lighter model for this run, add **“Use `gpt-6-luna` for both subagents.”** For a persistent default, add this under `[agents]` in `%USERPROFILE%\.codex\config.toml` and start a new chat. If the section already exists, add the key there. [Configuration reference](https://learn.chatgpt.com/docs/config-file/config-reference)

```toml
[agents]
default_subagent_model = "gpt-6-luna"
```





me:
Act as an orchestrator responsible for finding the best offer for the Hollyland LARK A1 wireless microphone system with delivery to Bratislava, Slovakia.

Spawn three independent subagents and run them in parallel:

- **Agent 1:** Search on Alza.sk.
- **Agent 2:** Search on Muziker.sk.
- **Agent 3:** Search on Amazon.de.

Each agent must independently find and report:

- Exact product name and configuration.
- Current product price in EUR.
- Stock availability.
- Shipping cost to Bratislava.
- Estimated delivery date.
- Total price, including shipping.
- Direct link to the product page.

**Use `gpt-6-luna` for all subagents.** &#x20;

Wait for all three agents to complete their tasks. As the orchestrator, verify that the offers concern the same product configuration and present the results in a single comparison table.

Identify the cheapest option, the fastest delivery option, and the best overall option considering both price and delivery time. Briefly justify your final recommendation.

Use current website information. Do not invent missing prices or delivery estimates. If information is unavailable, explicitly indicate it.

Do not place any orders.





Codex:
**Best overall: Alza.sk’s Mint Green LARK A1 Combo.** It had the lowest price I could verify on a retailer’s own product page, **€54.90**, and Alza advertised next-morning AlzaBox delivery for this listing. Confirm the price and delivery date for your Bratislava locker or address at checkout.

I ran three `gpt-6-luna` subagents in parallel and waited for all three. I compared the **Combo** kit across colors: two transmitters, USB-C and Lightning receivers, and a charging case. [Hollyland kit details](https://eu.hollyland.com/products/lark-a1)

| Store and product | Item price | Stock | Shipping to Bratislava | Estimated delivery | Total with shipping |
|---|---:|---|---|---|---:|
| [Alza.sk — LARK A1 Combo Mint Green](https://www.alza.sk/hollyland-lark-a1-combo-mint-green-d13459306.htm) | €54.90 | Listed in stock on the product page. Another Alza listing showed supplier stock. | AlzaBox from €1.85. Standard address delivery €3.58. [Alza rates](https://www.alza.sk/dorucenie) | AlzaBox advertised for the next morning if ordered by midnight. Exact locker or address date unverified. | **From €56.75** via AlzaBox or **€58.48** at the published address rate. Checkout totals unverified. |
| [Muziker.sk — LARK A1 Combo Sky Blue](https://www.muziker.sk/hollyland-lark-a1-combo-sky-blue-with-usb-c-lightning) | €69.90 | One unit inbound. Availability expected within two weeks. | Exact fee unavailable. [Muziker rates](https://www.muziker.sk/doprava) | Unavailable. Two weeks is the stock estimate. | Unavailable |
| [Amazon.de — LARK A1 Combo Space Gray](https://www.amazon.de/dp/B0FSF3V13L) | Unverified on Amazon. An [indexed Marketplace Combo offer](https://geizhals.de/hollyland-lark-a1-combo-schwarz-a3508664.html) showed €52.36, which I couldn’t tie to this product link. | Unverified | Unavailable | Unavailable | Unavailable |

- **Cheapest with shipping evidence:** Alza, from **€56.75** via AlzaBox. Amazon’s lower indexed item price leaves the delivered price unresolved.
- **Fastest advertised option:** Alza’s next-morning AlzaBox pickup. The fastest home delivery couldn’t be verified.

No orders were placed.
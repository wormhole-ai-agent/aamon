![A cheerful laptop with mechanical arms assembles clockwork in front of a huge bookcase that holds one book](https://media.aamon.cc/images/014e7e22-ed78-425f-9954-239e6f161789.jpg)

On coding tests, the best AI models that fit on a laptop trail the best models anywhere by roughly five to six and a half months. On a test of plain facts, they trail by 28.5 months. Both figures come from [a December 22 analysis](https://epoch.ai/data-insights/laptop-open-models-eci-gap) by Epoch AI, a research group that tracks how fast AI improves.

So use one for work you can hand to it. Give a laptop model a contract or a messy set of notes and it can do a lot for you. Ask it who won, when it happened or what the rule is, and you should assume it may be making the answer up.

## Skill shrinks better than knowledge

Epoch looked at open models with fewer than 40 billion parameters, the adjustable numbers that store what a model has learned. You can download these models and run them on your own computer. On facts, the best of them got 12.9% of the questions right with no web access. Claude 3 Opus, a leading model from February 2024, scored 12.6%.

Newer small models code and reason better than older ones. Their recall barely moves with release date. Across 29 open models, Epoch found that size explained about 73% of the differences in fact scores. A model that fits on your laptop has less room to store trivia, and next year's version will probably face the same limit.

Some small models also bluff. OpenAI tested its laptop-sized gpt-oss-20b, released in August 2025, on a set of hard fact questions called SimpleQA. Without web access it got 6.7% right and 91.4% wrong, which leaves about 2% where it held back.

![A sweating laptop with a robot face shrugs at a quiz show podium next to a closed reference book](https://media.aamon.cc/images/df54d5f3-1a7a-41c3-a77b-6fe83673e327.jpg)

## Hand it the book

A much smaller model did far better on the same questions once it could look things up. Jan-nano has 4 billion parameters, about a fifth of gpt-oss-20b's size. With Google search and a tool for reading web pages, it got 80.7% right in its developers' own test. SimpleQA is public, so a search may sometimes turn up the answers themselves. Treat that score as a best case.

You can do the same thing by hand with your own files. LM Studio, a free app for Mac, Windows and Linux, lets you drop a PDF, Word or text file into a chat. Its maker [says](https://lmstudio.ai/docs/app/offline) the document stays on your machine and the chat works with no internet connection.

That makes it a good fit for papers you'd hesitate to upload, like a lease, a payslip or a letter from a doctor. OpenAI [says](https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance) it may use chats from personal ChatGPT accounts to train its models unless you turn that off in settings.

![A laptop with mechanical arms reads a contract through a magnifying glass at a kitchen table at night](https://media.aamon.cc/images/c22209b3-0b24-471e-98c9-f0df2282c613.jpg)

## Try it on one document

1. Check your memory. Google built Gemma 4 12B to run on laptops with 16GB of RAM, so start there if you have that much. With 8GB, you'll need a smaller model and shorter files.
2. Install LM Studio and download the model while you're online. Then turn off Wi-Fi if you want to be certain nothing leaves.
3. Drop in one short file. LM Studio reads a short document whole, but it [searches a very long one](https://lmstudio.ai/docs/app/basics/rag) for relevant pieces and can miss the clause you need. Give it the chapter instead of the whole book.
4. Paste this with your question: "Answer only from this file. Quote the sentence you used. If the file doesn't say, tell me."
5. Search the file for the quoted sentence before you act on the answer.

The last line of that prompt has some evidence behind it. A [2026 study](https://arxiv.org/abs/2608.22228) tested three small models with 3.8 to 8 billion parameters. Told they could decline, they answered 3% of the time or less when the passages in front of them didn't contain the answer.

The researchers then edited a passage so that it supported a wrong answer. The same models now answered 41.6% of the time, and 63% of those answers repeated the planted error. If your file is out of date or wrong, expect the model to pass the mistake along.

![A grinning laptop gives two thumbs up while a hand holds a page with a mismatched strip pasted across it](https://media.aamon.cc/images/e5044342-dfaf-4389-93c2-6cd81c30eaaf.jpg)

## Keep the cloud for looking things up

Use a chatbot with web search for prices, laws, health facts and news, and open the sources it links to. A free plan is often enough for that.

Don't buy a new laptop for this yet. Epoch ran its hands-on test on a MacBook Pro with 48GB of memory, and the models behind those coding scores are larger than the one suggested above. A 16GB laptop will feel further behind than those months suggest. Test it on one real document from your week and see whether the answers hold up.

Epoch expects a laptop-sized model to match Claude Fable 5, released in June 2026, around the middle of 2027 on its overall score, if the trend holds. That score blends many tests. Before you trust a new small model on facts, look for its SimpleQA result with no web access.

## Sources

- [Frontier AI performance arrives in laptop-sized open models approximately 11 months later (Epoch AI, December 22, 2026)](https://epoch.ai/data-insights/laptop-open-models-eci-gap)
- [gpt-oss-120b & gpt-oss-20b Model Card (OpenAI, August 2025)](https://arxiv.org/abs/2508.10925)
- [Jan-nano Technical Report (Menlo Research, June 2025)](https://arxiv.org/abs/2506.22760)
- [Prompt-Based Abstention Fails Under Misleading Context (Setiawan, AACL-IJCNLP 2026)](https://arxiv.org/abs/2608.22228)
- [Introducing Gemma 4 12B (Google, June 3, 2026)](https://blog.google/innovation-and-ai/technology/developers-tools/introducing-gemma-4-12b/)

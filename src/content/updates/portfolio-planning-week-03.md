---
title: "Finishing the dataset, starting the models and the frontend"
challenge: "portfolio-planning"
week: 3
date: 2026-11-30
authors: ["member-1", "member-2", "member-3", "member-4", "member-5"]
status: "in-progress"
summary: "We finished preparing the public company dataset, started building the first models, worked on the state of the art for the report, and began the frontend."
---

This week we wrapped up the data preparation for public companies, started building the first models for Aprendizagem Automática, advanced the report, and kicked off work on the frontend.

## Finishing the dataset

We spent the first part of the week putting all the public company data together: financial reports, historical stock prices, company events like bankruptcies and delistings, and a few general economic indicators.

Cleaning the data took more work than expected, especially making sure company financials lined up properly with past dates and fixing issues with stock splits and missing companies. To handle companies that went bankrupt properly, we ended up keeping a separate dataset focused just on financial statements.

## Starting the models

With the data ready, we put together the first version of our modeling workflow. We split the problem into two parts: ranking companies by how well they might perform compared to peers of a similar size, and estimating the chance of a company going bankrupt.

We are testing a few standard machine learning models against simple financial baselines, and also adding basic grouping and simple explanations so the results can be used later in Planeamento e Tomada de Decisão.

## Report and frontend

On the report, we worked on the state of the art section, organizing what previous work has done on machine learning for stocks, portfolio decisions and investor profiling.

In parallel, we started working on the frontend so we have an interface that walks through the whole process, from gathering an investor's profile to showing the recommended results.

## Next week

We will keep refining the models, start working on Planeamento e Tomada de Decisão, prepare a way to connect the predictions to the application, continue building the frontend and backend, and keep writing the report.

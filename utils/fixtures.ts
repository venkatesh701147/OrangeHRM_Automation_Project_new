import { test as baseTest } from "@playwright/test";
import { TestBase } from "./TestBase";

type TestFixtures = {
  testBase: TestBase;
};

export const test = baseTest.extend<TestFixtures>({
  testBase: async ({}, use) => {
    const base = new TestBase();
    await base.init(); 
    await use(base);
    await base.close(); 
  },
});

/// <reference types="cypress" />

import homePage from "./pages/homePage.js";
import addNewCarPage from "./pages/addNewCarPage.js";
import signInPersonalCabinet from "./pages/signInPersonalCabinet.js";
import expensesPage from "./pages/expensesPage.js";
import deleteCarsPage from "./pages/deleteCarsPage.js";

const cars = {
  car1: { brand: "Porsche", model: "911", mileage: 9865 },
  car2: { brand: "Ford", model: "Fiesta", mileage: 3505 },
};

const fuelLiters = {
  car1: 1500,
  car2: 800,
};

const pricePerLiter = 2;

const carExpenses = {
  car1: {
    mileage: cars.car1.mileage + 1000,
    liters: fuelLiters.car1,
    totalCost: fuelLiters.car1 * pricePerLiter,
  },
  car2: {
    mileage: cars.car2.mileage + 1000,
    liters: fuelLiters.car2,
    totalCost: fuelLiters.car2 * pricePerLiter,
  },
};

describe("Garage", () => {
  beforeEach(() => {
    homePage.visit().then(() => homePage.openSignInModal());
  });

  it("adds two cars", () => {
    signInPersonalCabinet.signIn();
    deleteCarsPage.deleteAllCars();

    addNewCarPage.addCar(cars.car1);
    addNewCarPage.addCar(cars.car2);
  });

  it("adds fuel expense for Porsche 911", () => {
    signInPersonalCabinet.signIn();
    expensesPage.openFuelExpenses(cars.car1);
    expensesPage.addFuelExpense(carExpenses.car1);
  });

  it("adds fuel expense for Ford Fiesta", () => {
    signInPersonalCabinet.signIn();
    expensesPage.openFuelExpenses(cars.car2);
    expensesPage.addFuelExpense(carExpenses.car2);
  });

  after(() => {
    cy.contains("a", "Garage").click();
  });
});

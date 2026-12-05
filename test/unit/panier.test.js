
const { expect } = require("chai");
const {
  verifierQuantite,
  calculerTotal
} = require("../../src/panier");

describe("Panier - Vérification des quantités", () => {

  it("TC01 - Refuse une quantité de 0", () => {
    expect(() => verifierQuantite(0, 12))
      .to.throw(
        RangeError,
        "La quantité doit être un entier positif"
      );
  });

  it("TC02 - Accepte une quantité de 1", () => {
    expect(() => verifierQuantite(1, 12))
      .not.to.throw();
  });

  it("TC03 - Accepte une quantité de 12", () => {
    expect(() => verifierQuantite(12, 12))
      .not.to.throw();
  });

  it("TC04 - Refuse une quantité de 13", () => {
    expect(() => verifierQuantite(13, 12))
      .to.throw(RangeError, "Stock insuffisant");
  });

});

describe("Panier - calculerTotal", () => {

  let tajines;

  beforeEach(() => {
    tajines = {
      price: 250,
      quantity: 2
    };
  });

  it("TC05 - Livraison payante sous 1000 MAD", () => {
    const total = calculerTotal(
      [tajines],
      { ville: "Rabat" }
    );

    expect(total).to.equal(535);
  });

  it("TC06 - Livraison offerte dès 1000 MAD", () => {
    tajines.quantity = 4;

    const total = calculerTotal(
      [tajines],
      { ville: "Rabat" }
    );

    expect(total).to.equal(1000);
  });

  it("applique RAMADAN20 (-20 %)", () => {
    const total = calculerTotal(
      [tajines],
      {
        ville: "Rabat",
        codes: ["RAMADAN20"]
      }
    );

    expect(total).to.equal(435);
  });

  it("TC07 - RAMADAN20 ne doit être appliqué qu'une seule fois", () => {

  const total = calculerTotal(
    [tajines],
    {
      ville: "Rabat",
      codes: ["RAMADAN20", "RAMADAN20"]
    }
  );

  expect(total).to.equal(435);

});
});
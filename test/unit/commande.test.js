
const { expect } = require("chai");
const sinon = require("sinon");
const { passerCommande } = require("../../src/commande");

describe("Commande - paiement simulé (stub)", () => {

  let lignes;
  let options;
  let paiement;

  beforeEach(() => {
    lignes = [
      { price: 250, quantity: 2 }
    ];

    options = {
      ville: "Rabat",
      codes: []
    };

    paiement = {
      debiter: sinon.stub()
    };
  });

  it("Retourne PAYEE lorsque le paiement est accepté", async () => {

    paiement.debiter.resolves({
      ok: true,
      id: "TX-TEST-001"
    });

    const resultat = await passerCommande(
      lignes,
      options,
      paiement
    );

    expect(resultat.statut).to.equal("PAYEE");
    expect(resultat.total).to.equal(535);
    expect(resultat.transaction).to.equal("TX-TEST-001");

    sinon.assert.calledOnceWithExactly(
      paiement.debiter,
      535
    );

  });

  it("Retourne REFUSEE lorsque le paiement est refusé", async () => {

    paiement.debiter.resolves({
      ok: false
    });

    const resultat = await passerCommande(
      lignes,
      options,
      paiement
    );

    expect(resultat.statut).to.equal("REFUSEE");
    expect(resultat.total).to.equal(535);

    sinon.assert.calledOnceWithExactly(
      paiement.debiter,
      535
    );

  });

});
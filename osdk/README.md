<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-jukyu — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-jukyu-v1`
- **Display Name**: Jukyu Supply-Demand Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `jukyuSupplyDemandToRepositoryAnchor` -> `gov.RepositoryAnchor`, `jukyuSupplyDemandToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `SupplyDemandSignal` (PK: `entityId`) — Normalized supply or demand signal ingested from a domain actor and adapted into the jukyu equilibrium model.
- `EquilibriumSnapshot` (PK: `entityId`) — Point-in-time capture of the supply-demand equilibrium state computed by the Pregel graph engine.
- `CompanyExposure` (PK: `entityId`) — Ranked exposure profile for a company derived from stress propagation results across the supply chain.
- `StressPropagationRun` (PK: `entityId`) — Record of a bounded Pregel stress propagation execution over the supply chain graph.
- `OutboxSignal` (PK: `entityId`) — Target-company signal written to the outbox for downstream dispatch to domain actors.

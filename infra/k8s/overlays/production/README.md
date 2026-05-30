# production overlay (THIN STUB)

Not ready to apply. Mirrors `../staging` with production values
(`server_name = unerror.dev`, `community.unerror.com` / `api.unerror.com` hosts,
2+ web replicas). Complete the same checklist as staging (see
`../staging/README.md`), plus production-only hardening:

- Managed Postgres with **PITR** + off-cluster logical dumps (docs/06 Backups/DR).
- Continuwuity **PodDisruptionBudget** + CSI `VolumeSnapshot` schedule for RocksDB.
- Right-sized resource requests/limits for the production RocksDB working set.
- Run the backup/restore drill before launch (roadmap M7).

Production is the one place data loss is unrecoverable — do not apply until
managed Postgres and the backup story are in place.

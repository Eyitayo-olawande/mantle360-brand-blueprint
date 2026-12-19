import { describe, expect, it } from "vitest";

import { sslFor } from "@/lib/db-ssl";

describe("sslFor", () => {
  it("skips TLS for a database on the same machine", () => {
    expect(sslFor("postgres://u:p@127.0.0.1:5432/db")).toBe(false);
    expect(sslFor("postgres://u:p@localhost/db")).toBe(false);
  });

  it("requires TLS for a remote database", () => {
    expect(sslFor("postgres://u:p@db-postgresql-lon1-12345.ondigitalocean.com:25060/db")).toBe("require");
  });

  it("requires TLS when the URL cannot be parsed", () => {
    expect(sslFor("not a url")).toBe("require");
  });
});

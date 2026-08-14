Hooks
| Hook           | Kab Run Hota Hai               | Use Case                             |
| -------------- | ------------------------------ | ------------------------------------ |
| `beforeAll()`  | Sabse pehle, sirf 1 baar       | Setup, config, auth token, test data |
| `beforeEach()` | Har test se pehle              | Open URL, login, navigate            |
| `afterEach()`  | Har test ke baad               | Screenshot, logout, cleanup          |
| `afterAll()`   | Sab tests ke baad, sirf 1 baar | Cleanup, close connections           |

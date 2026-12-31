# 08: Slow under load

A shop page adds up all orders of one customer. The table has 1,000,000 orders. `before` has no index, `after` has one.

You also need [k6](https://grafana.com/docs/k6/latest/set-up/install-k6/). Start the shop in one terminal:

```
npm run 08:before
```

It needs some seconds to create the orders. Then run the load test in a second terminal:

```
k6 run 08-slow-under-load/summary.k6.js
```

Stop the shop with Ctrl+C and do the same with `npm run 08:after`. Your numbers will be different from mine, because every computer is different. Compare before and after on the same computer.

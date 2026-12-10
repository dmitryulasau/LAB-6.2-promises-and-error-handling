# How to setup

```
git clone https://github.com/dmitryulasau/LAB-6.2-promises-and-error-handling.git

cd LAB-6.2-promises-and-error-handling-main

npm install

npm start
```

## Critical Thinking Questions

### 1. Why is it important to handle errors for each individual API call rather than just at the end of the promise chain?

If you put `.catch()` only at the end: one failed call can stop the whole chain and you may lose the results from successful calls.

Using `.catch()` for each call lets the others continue even if one fails. You also know exactly which call had a problem.

### 2. How does using custom error classes improve debugging and error identification?

Custom errors like `NetworkError` and `DataError` make it easier to understand what went wrong. You can use `instanceof` to handle each error differently.

### 3. When might a retry mechanism be more effective than an immediate failure response? (Optional)

### Questions?

[Dmitry Ulasau](https://github.com/dmitryulasau)

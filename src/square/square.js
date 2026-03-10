const square = (num) => {
  if (num === 1) {
    console.log("return 1");
    return 1;
  }

  console.log("pow called");
  return Math.pow(num, 2);
};

module.exports = square;

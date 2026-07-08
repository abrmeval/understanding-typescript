//When we donow know the exact value we spect, we can use the unknown value
// The difference with any, is that any is practically vanilla javascript whereas unknown adds some extra checks
//It forces the dev to validate the type spected before working with the parameter as intended
function process(val: unknown) {
  if (
    typeof val === "object" &&
    !!val &&
    "log" in val &&
    typeof val.log === "function"
  ) {
    val.log();
  }
}

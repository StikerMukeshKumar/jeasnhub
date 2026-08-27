export const formatINR = (value: number) =>
  `₹${value.toLocaleString("en-IN")}`;

export const cn = (...classes: (string | false | undefined | null)[]) =>
  classes.filter(Boolean).join(" ");

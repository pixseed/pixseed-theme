// Minimal JSX types for viewing the TSX sample without installing React.
declare namespace JSX {
  interface IntrinsicAttributes {
    key?: string | number;
  }

  interface SampleAttributes extends IntrinsicAttributes {
    "aria-label"?: string;
    className?: string;
    "data-stock"?: number;
  }

  type IntrinsicElements = {
    [Tag in keyof HTMLElementTagNameMap]: SampleAttributes;
  };
}

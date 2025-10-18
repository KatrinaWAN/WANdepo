import * as React from "react";
import { cva } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-white shadow-md hover:bg-primary-dark active:scale-95",
        destructive:
          "bg-destructive text-white shadow-md hover:opacity-90 active:scale-95",
        outline:
          "border-2 border-border bg-transparent text-foreground hover:bg-muted active:scale-95",
        secondary:
          "bg-secondary text-white shadow-md hover:bg-secondary-light active:scale-95",
        ghost:
          "text-foreground hover:bg-muted hover:text-foreground active:scale-95",
        link: "text-primary underline-offset-4 hover:underline",
        premium:
          "gradient-primary text-white shadow-glow hover:shadow-xl active:scale-95 font-semibold",
        success:
          "bg-success text-white shadow-md hover:opacity-90 active:scale-95",
      },
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-lg px-3 text-xs",
        lg: "h-12 rounded-xl px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export const Button = React.forwardRef(
  ({ className = "", variant, size, ...props }, ref) => {
    const Comp = "button";
    return (
      <Comp
        className={`${buttonVariants({ variant, size })} ${className}`}
        ref={ref}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

import { Toaster as SonnerToaster } from "sonner";

export const Toaster = ({ ...props }) => {
  return (
    <SonnerToaster
      className="toaster group"
      toastOptions={{
        classNames: {
          toast:
            "group toast group-[.toaster]:bg-card group-[.toaster]:text-card-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg group-[.toaster]:rounded-xl",
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-white",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
          error: "group-[.toast]:bg-destructive group-[.toast]:text-white",
          success: "group-[.toast]:bg-success group-[.toast]:text-white",
          warning: "group-[.toast]:bg-warning group-[.toast]:text-white",
          info: "group-[.toast]:bg-accent group-[.toast]:text-white",
        },
      }}
      {...props}
    />
  );
};

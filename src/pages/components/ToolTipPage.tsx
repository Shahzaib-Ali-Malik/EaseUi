import { ToolTip } from "@/components/ToolTip";
import { Button } from "@/components/Button";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

export default function Example() {
  let usageCode = `
  import { ToolTip } from "@/components/ToolTip";
  import { Button } from "@/components/Button";
  import ComponentDemo from "../ComponentsDemo";
  <div>
      <ComponentDemo  code={usageCode}>
       <div className="flex gap-4">

      //  Position-Top

         <ToolTip content="Yeh dark tooltip hai" position="top" variant="dark">
          <Button>Hover Top</Button>
        </ToolTip>

      //  Position-Bottom

         <ToolTip content="Yeh dark tooltip hai" position="bottom" variant="dark">
          <Button>Hover Bottom</Button>
        </ToolTip>

      //  Position-Left with delay of 1sec

        <ToolTip delay={1000} content="Yeh dark tooltip hai" position="left" variant="dark">
          <Button>Hover Left</Button>
        </ToolTip>

      //  Position-right

        <ToolTip content="Yeh dark tooltip hai" position="right" variant="dark">
          <Button>Hover Right</Button>
        </ToolTip>
       </div>
      </ComponentDemo> 
    </div>
  `

  const propsData = [
     {
      prop: "content",
      type: "string",
      default: "-",
      description: "You want to show in the ToolTip",
    },
    {
      prop: "variant",
      type: "'light' | 'dark'",
      default: "light",
      description: "The visual style variant of the ToolTip",
    },
    {
      prop: "position",
      type: "'top' | 'bottom' | 'left' | 'right'",
      default: "top",
      description: "On which side of the element to show",
    },
    {
      prop: "children",
      type: "ReactNode",
      default: "-",
      description: "Content inside the ToolTip",
    },
    {
      prop: "delay",
      type: "number",
      default: "100ms",
      description: "Trigger after 100ms",
    },
  ]

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4 flex-wrap">
        <h1 className="text-4xl font-bold"
        style={{ color: "var(--text-color)" }}>ToolTip</h1>
        <p className="text-lg" style={{ color: "var(--text-color)" }}>A small pop-up box that shows extra information when you put your mouse cursor over an item on a screen, like a button, icon, or link</p>
      </div>
      {/* Basic Usage */}
      <ComponentDemo  code={usageCode}>
       <div className="flex gap-4">
         <ToolTip content="Yeh dark tooltip hai" position="top" variant="dark">
          <Button>Hover Top</Button>
        </ToolTip>

         <ToolTip content="Yeh dark tooltip hai" position="bottom" variant="dark">
          <Button>Hover Bottom</Button>
        </ToolTip>

        <ToolTip delay={1000} content="Yeh dark tooltip hai" position="left" variant="dark">
          <Button>Hover Left</Button>
        </ToolTip>

        <ToolTip content="Yeh dark tooltip hai" position="right" variant="dark">
          <Button>Hover Right</Button>
        </ToolTip>
       </div>
      </ComponentDemo>

     <section className="space-y-4">
        <h2 className="text-2xl font-semibold" 
          style={{ color: "var(--text-color)" }}
        >API Reference</h2>
        <PropsTable data={propsData} />
      </section>
      
    </div>
  );
}
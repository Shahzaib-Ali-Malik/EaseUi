import { Navbar } from "@/components/navbar";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

const NavbarPage = () => {

  const propsData = [
    {
      prop: "variant",
      type: "'light' | 'dark' | 'primary' | 'glass'",
      default: "'light'",
      description: "What type of variant of navbar you want",
    },
    {
      prop: "size",
      type: "'default' | 'sm' | 'md' | 'lg'",
      default: "default",
      description: "size/height of the navbar",
    },
    {
      prop: "animation",
      type: "fadeIn",
      default: "fadeIn",
      description: "Specifies which entrance animation to use when click on button.",
    },
  ]
  const usageCode = `
  import ComponentDemo from "../ComponentsDemo";
  import { Navbar } from "@/components/navbar";

      <Navbar />
        `;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-col gap-4">
        <h1 className="text-4xl font-bold " style={{ color: "var(--text-color)" }}>Navbar</h1>
        <p className="text-lg" style={{ color: "var(--text-color)" }}> User interface element containing links, buttons, or icons that help users move through different pages or sections of a website, app</p>
      </div>
      <ComponentDemo code={usageCode}>
        <Navbar />
      </ComponentDemo>

      <section className="space-y-4">
        <h2 className="text-2xl font-semibold" 
          style={{ color: "var(--text-color)" }}
        >API Reference</h2>
        <PropsTable data={propsData} />
      </section>


    </div>
  );
};

export default NavbarPage;

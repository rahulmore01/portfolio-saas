import React from "react";

interface ItemCardProps {
  imgLink: string;
  name: string;
  link?: string;
}

interface DeskSetupItem {
  imgLink: string;
  name: string;
  affiliateLink: string;
}

interface CodeEditor {
  editorName: string;
  theme: string;
  extensions: string[];
}

interface App {
  imgLink: string;
  name: string;
  purpose: string;
}

interface SetupData {
  deskSetup: DeskSetupItem[];
  insideLaptop: {
    codeEditor: CodeEditor;
    apps: App[];
  };
}

// Sample setupData
const setupData: SetupData = {
  deskSetup: [
    {
      imgLink: "https://example.com/headphones.jpg",
      name: "Sony WH-1000XM4",
      affiliateLink: "https://affiliate-link.com/headphones",
    },
    {
      imgLink: "https://example.com/mouse.jpg",
      name: "Logitech MX Master 3",
      affiliateLink: "https://affiliate-link.com/mouse",
    },
    {
      imgLink: "https://example.com/laptop.jpg",
      name: 'MacBook Pro 16" M1',
      affiliateLink: "https://affiliate-link.com/laptop",
    },
    {
      imgLink: "https://example.com/table.jpg",
      name: "Ikea Bekant Desk",
      affiliateLink: "https://affiliate-link.com/table",
    },
  ],
  insideLaptop: {
    codeEditor: {
      editorName: "Visual Studio Code",
      theme: "One Dark Pro",
      extensions: ["ESLint", "Prettier", "Live Server"],
    },
    apps: [
      {
        name: "Postman",
        purpose: "API testing",
        imgLink: "https://example.com/postman.jpg",
      },
      {
        name: "Figma",
        purpose: "UI/UX design",
        imgLink: "https://example.com/figma.jpg",
      },
      {
        name: "Slack",
        purpose: "Team communication",
        imgLink: "https://example.com/slack.jpg",
      },
      {
        name: "Notion",
        purpose: "Project management",
        imgLink: "https://example.com/notion.jpg",
      },
    ],
  },
};

// ItemCard component
const ItemCard: React.FC<ItemCardProps> = ({ imgLink, name, link }) => (
  <div className="flex flex-col items-center">
    <img src={imgLink} alt={name} className="w-32 h-32 object-cover" />
    <h3 className="text-lg font-semibold mt-2">{name}</h3>
    {link && (
      <a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="text-blue-600"
      >
        Buy on Affiliate Link
      </a>
    )}
  </div>
);

// DeskSetupComponent
const DeskSetupComponent: React.FC<{ items: DeskSetupItem[] }> = ({
  items,
}) => (
  <div className="grid grid-cols-2 gap-4">
    {items.map((item, index) => (
      <ItemCard
        key={index}
        imgLink={item.imgLink}
        name={item.name}
        link={item.affiliateLink}
      />
    ))}
  </div>
);

// CodeEditorComponent
const CodeEditorComponent: React.FC<{ codeEditor: CodeEditor }> = ({
  codeEditor,
}) => (
  <div className="p-4 border rounded-md">
    <h2 className="text-xl font-semibold">
      Code Editor: {codeEditor.editorName}
    </h2>
    <p className="text-sm text-gray-600">Theme: {codeEditor.theme}</p>
    <div className="mt-2">
      <h3 className="text-md font-semibold">Extensions:</h3>
      <ul className="list-disc list-inside">
        {codeEditor.extensions.map((extension, index) => (
          <li key={index}>{extension}</li>
        ))}
      </ul>
    </div>
  </div>
);

// AppsComponent
const AppsComponent: React.FC<{ apps: App[] }> = ({ apps }) => (
  <div className="grid grid-cols-2 gap-4">
    {apps.map((app, index) => (
      <ItemCard
        key={index}
        imgLink={app.imgLink}
        name={app.name}
        link={app.purpose} // Assuming that `purpose` is not used as a link
      />
    ))}
  </div>
);

// Main SetupComponent
const Setup: React.FC = () => (
  <div className="space-y-8">
    <section>
      <h2 className="text-2xl font-semibold">Desk Setup</h2>
      <DeskSetupComponent items={setupData.deskSetup} />
    </section>
    <section>
      <h2 className="text-2xl font-semibold">Inside My Laptop</h2>
      <div className="space-y-4">
        <CodeEditorComponent codeEditor={setupData.insideLaptop.codeEditor} />
        <AppsComponent apps={setupData.insideLaptop.apps} />
      </div>
    </section>
  </div>
);

export default Setup;

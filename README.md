# Frontend Bundle Builder

A React + TypeScript implementation of a multi-step security system bundle builder based on the provided Figma design.

## Live Features

- Multi-step accordion workflow
- Product variant selection
- Independent variant quantities
- Quantity synchronization between builder and review panel
- Dynamic review panel updates
- Dynamic total price calculation
- Dynamic savings calculation
- LocalStorage persistence
- Responsive layout
- Redux Toolkit state management

---

## Tech Stack

- React
- TypeScript
- Redux Toolkit
- Tailwind CSS
- Vite

---

## Installation

Clone the repository:

```bash
git clone https://github.com/mahmoudalsayed123/Bundle-Builder
```

Move into the project:

```bash
cd bundle-builder
```

Install dependencies:

```bash
npm install
```

Run development server:

```bash
npm run dev
```

Build production version:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```

---

## Project Structure

```text
src/
│
├── components/
│
├── store/
│   ├── store.ts
│   └── bundleSlice.ts
│
├── types/
│
├── constants/
│
├── utils/
```

---

## State Management

Redux Toolkit is used to manage:

- Selected products
- Product variants
- Product quantities
- Review panel synchronization
- Pricing calculations

---

## Variant Handling

Each variant maintains its own quantity independently.

Example:

```text
Wyze Cam v4 (White) x2
Wyze Cam v4 (Black) x1
```

Switching between variants does not overwrite quantities.

---

## Pricing Logic

The application dynamically calculates:

- Current Total
- Original Total
- Savings

Example:

```text
Original Total: $238.81
Current Total:  $187.89
Savings:        $50.92
```

---

## Persistence

The "Save my system for later" feature uses LocalStorage.

Users can:

1. Configure a system
2. Save it
3. Refresh the page
4. Restore their previous configuration

---

## Responsive Design

The layout adapts to:

- Desktop
- Tablet
- Mobile

The review panel and accordion remain usable across different screen sizes.

---

## Assumptions

- Product data is loaded from local JSON/constants.
- Checkout is a placeholder action as specified in the assignment.
- No backend was required for the implementation.

---

## Future Improvements

- API integration
- Unit testing
- End-to-end testing
- Performance optimizations
- Backend persistence

---

## Author

Mahmoud AlSayed Saber

Frontend Developer

- LinkedIn: https://www.linkedin.com/in/mahmoud-sayed-20021b295/
- GitHub: https://github.com/mahmoudalsayed123

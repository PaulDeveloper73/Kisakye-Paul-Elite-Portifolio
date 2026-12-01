// src/App.test.tsx
import { render, screen } from '@testing-library/react';
import App from './App';
import { PROJECTS } from './data';

describe('App Component', () => {
  it('renders portfolio name', () => {
    render(<App />);
    expect(screen.getByRole('heading', { name: /Kisakye Paul/i, level: 1 })).toBeInTheDocument();
  });

  it('renders each live project with its supplied preview image and application link', () => {
    render(<App />);

    expect(PROJECTS).toHaveLength(4);
    for (const project of PROJECTS) {
      expect(screen.getByRole('link', { name: `Preview ${project.title} live` })).toHaveAttribute(
        'href',
        project.liveUrl
      );
      expect(screen.getByAltText(`${project.title} dashboard preview`)).toHaveAttribute(
        'src',
        project.image
      );
    }

    expect(
      screen
        .getAllByRole('link', { name: /View Live Application/ })
        .map((link) => link.getAttribute('href'))
    ).toEqual(PROJECTS.map((project) => project.liveUrl));
  });
});

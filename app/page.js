'use client';
import { useEffect, useRef, useState } from 'react';

const defaultFields = [
  ['Main focus', 'focus'],
  ['Work mode', 'mode'],
  ['Skills mentioned', 'skills'],
  ['Responsibilities', 'work'],
];

export default function Careers() {
  const [roles, setRoles] = useState([]);
  const [loadingRoles, setLoadingRoles] = useState(true);
  const [rolesError, setRolesError] = useState('');
  const [ids, setIds] = useState([]);
  const [comparing, setComparing] = useState(false);
  const [loadingCompare, setLoadingCompare] = useState(false);
  const [compareError, setCompareError] = useState('');
  const [comparedRoles, setComparedRoles] = useState([]);
  const [fields, setFields] = useState(defaultFields);

  const title = useRef(null);
  const compare = useRef(null);

  async function loadRoles() {
    setLoadingRoles(true);
    setRolesError('');
    try {
      const res = await fetch('/api/roles');
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to load internship roles.');
      }
      setRoles(Array.isArray(data.roles) ? data.roles : []);
    } catch (err) {
      setRolesError(err.message || 'Unable to fetch internship roles.');
    } finally {
      setLoadingRoles(false);
    }
  }

  useEffect(() => {
    loadRoles();
  }, []);

  useEffect(() => {
    if (comparing && comparedRoles.length === 2) {
      title.current?.focus();
    }
  }, [comparing, comparedRoles]);

  const selectedRoles = ids
    .map((id) => roles.find((role) => role.id === id))
    .filter(Boolean);

  function select(id) {
    setIds((current) => {
      if (!roles.some((role) => role.id === id)) return current;
      if (current.includes(id)) return current.filter((value) => value !== id);
      return current.length < 2 ? [...current, id] : current;
    });
    setComparing(false);
    setCompareError('');
    setComparedRoles([]);
  }

  async function runComparison() {
    if (comparing && comparedRoles.length === 2) {
      title.current?.focus();
      return;
    }
    if (ids.length !== 2) return;

    setLoadingCompare(true);
    setCompareError('');
    try {
      const query = encodeURIComponent(ids.join(','));
      const res = await fetch(`/api/compare?ids=${query}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to compare selected roles.');
      }
      setComparedRoles(Array.isArray(data.roles) ? data.roles : []);
      if (Array.isArray(data.fields) && data.fields.length > 0) {
        setFields(data.fields);
      }
      setComparing(true);
    } catch (err) {
      setCompareError(err.message || 'Unable to compare roles.');
      setComparing(false);
    } finally {
      setLoadingCompare(false);
    }
  }

  function close() {
    setComparing(false);
    requestAnimationFrame(() => compare.current?.focus());
  }

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <div className="wrap masthead">
          <a className="brand" href="https://www.cynbit.in/careers">
            <span aria-hidden="true">C</span>Cynbit Careers
          </a>
          <span className="badge">Unofficial prototype</span>
        </div>
      </header>
      <main id="main" className="wrap">
        <section className="hero" aria-labelledby="headline">
          <p className="eyebrow">
            <span /> CAREERS / TECH INTERNSHIPS
          </p>
          <h1 id="headline">
            Find the right
            <br />
            <em>internship for you.</em>
          </h1>
          <p className="intro">
            Compare the work, skills, and location for two Cynbit internships without switching between job pages.
          </p>
        </section>

        <section aria-labelledby="openings">
          <div className="section-head">
            <div>
              <h2 id="openings">Internship openings</h2>
              <p id="instructions">Choose any two roles to compare.</p>
            </div>
            <span className="count" aria-live="polite">
              {ids.length} / 2 selected
            </span>
          </div>

          {loadingRoles ? (
            <p role="status">Loading internship openings...</p>
          ) : rolesError ? (
            <div className="tray" role="alert">
              <div>
                <strong>Could not load roles</strong>
                <p>{rolesError}</p>
              </div>
              <div className="tray-actions">
                <button className="primary" onClick={loadRoles}>
                  Retry
                </button>
              </div>
            </div>
          ) : (
            <div className="grid" aria-describedby="instructions">
              {roles.map((role) => {
                const selected = ids.includes(role.id);
                return (
                  <article
                    key={role.id}
                    className={selected ? 'card selected' : 'card'}
                    aria-labelledby={role.id}
                  >
                    <div className="card-top">
                      <span className="mark" aria-hidden="true">
                        {role.mark}
                      </span>
                      <span className="index" aria-hidden="true">
                        {role.number}
                      </span>
                    </div>
                    <p className="focus">{role.focus}</p>
                    <h3 id={role.id}>{role.title}</h3>
                    <p>{role.summary}</p>
                    <span className="mode">{role.mode}</span>
                    <div className="card-actions">
                      <label>
                        <input
                          type="checkbox"
                          checked={selected}
                          disabled={!selected && ids.length === 2}
                          onChange={() => select(role.id)}
                          aria-label={'Compare ' + role.title}
                        />
                        <span>Compare</span>
                      </label>
                      <a href={role.url}>
                        View role <span aria-hidden="true">↗</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          )}

          <div className="tray">
            <div>
              <strong>Compare roles</strong>
              <p>
                {compareError
                  ? compareError
                  : ids.length === 2
                    ? selectedRoles.map((role) => role.title).join(' · ')
                    : ids.length === 1
                      ? 'Choose one more role.'
                      : 'Select two roles to get started.'}
              </p>
            </div>
            <div className="tray-actions">
              <button
                className="quiet"
                disabled={!ids.length || loadingCompare}
                onClick={() => {
                  setIds([]);
                  setComparing(false);
                  setCompareError('');
                  setComparedRoles([]);
                }}
              >
                Clear
              </button>
              <button
                ref={compare}
                className="primary"
                onClick={runComparison}
                disabled={ids.length !== 2 || loadingCompare}
                aria-expanded={comparing}
              >
                {loadingCompare ? 'Comparing...' : `Compare (${ids.length})`}{' '}
                <span aria-hidden="true">→</span>
              </button>
            </div>
          </div>
        </section>

        {comparing && comparedRoles.length === 2 && (
          <section className="results" aria-labelledby="results-title">
            <div className="section-head">
              <div>
                <p className="eyebrow">SIDE-BY-SIDE</p>
                <h2 id="results-title" ref={title} tabIndex={-1}>
                  Compare internships
                </h2>
              </div>
              <button className="quiet" onClick={close}>
                Close
              </button>
            </div>
            <table>
              <caption className="sr-only">
                Responsibilities, skills and work mode for the two selected internships
              </caption>
              <thead>
                <tr>
                  <th scope="col">Detail</th>
                  {comparedRoles.map((role) => (
                    <th scope="col" key={role.id}>
                      {role.title}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {fields.map(([label, key]) => (
                  <tr key={key}>
                    <th scope="row">{label}</th>
                    {comparedRoles.map((role) => (
                      <td key={role.id}>
                        {Array.isArray(role[key]) ? (
                          <ul>
                            {role[key].map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        ) : (
                          role[key]
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
                <tr>
                  <th scope="row">Posting</th>
                  {comparedRoles.map((role) => (
                    <td key={role.id}>
                      <a href={role.url} aria-label={'Open ' + role.title + ' posting'}>
                        View original <span aria-hidden="true">↗</span>
                      </a>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </section>
        )}
      </main>
      <footer className="wrap">
        Independent assessment prototype. It does not collect applications or change Cynbit’s website.{' '}
        <a href="https://www.cynbit.in/careers">Original Careers page ↗</a>
      </footer>
    </>
  );
}

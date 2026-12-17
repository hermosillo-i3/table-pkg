import React from 'react';
import PropTypes from 'prop-types';
import {Icon} from 'semantic-ui-react';

const legendStyle = {
    display: 'flex',
    alignItems: 'center',
    flexWrap: 'wrap',
    gap: '1.25rem',
    padding: '0.25rem 0',
    marginLeft: '1rem',
    color: 'rgba(0, 0, 0, 0.6)',
    fontSize: '12px',
};

const itemStyle = {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '0.35rem',
};

const swatchStyle = {
    width: '0.9em',
    height: '0.9em',
    borderRadius: '1px',
    border: '1px solid rgba(34, 36, 38, 0.15)',
    flex: '0 0 auto',
};

/**
 * @description Renders a color or icon key under the table. Each swatch reuses a row class from Table.scss.
 * @param {Object} props
 * @param {Array<{label: string, className?: string, icon?: string, iconColor?: string}>} [props.items] Legend entries. An empty list renders nothing.
 * @returns {JSX.Element|null}
 */
const TableLegend = ({items = [ ]}) => {
    if (items.length === 0) {
        return null;
    }

    return (
        <div style={legendStyle}>
           {items.map((item, index) => (
              <span style={itemStyle} key={`${item.label}-${index}`}>
                 {item.className ? (
                    <span className={item.className} style={swatchStyle} />
                 ) : (
                    item.icon && <Icon name={item.icon} color={item.iconColor} />
                 )}
                 {item.label}
              </span>
           ))}
        </div>
     );
};

TableLegend.propTypes = {
    items: PropTypes.arrayOf(PropTypes.shape({
        label: PropTypes.string.isRequired,
        className: PropTypes.string,
        icon: PropTypes.string,
        iconColor: PropTypes.string,
    })),
};

export default TableLegend;
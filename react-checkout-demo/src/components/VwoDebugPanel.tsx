import { useState } from 'react';
import {
  Box,
  Button,
  Card,
  Chip,
  Collapse,
  Divider,
  IconButton,
  Typography,
} from '@mui/material';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import PersonAddIcon from '@mui/icons-material/PersonAdd';
import { useCheckoutConfig } from '../hooks/useCheckoutConfig';
import { VWO_FEATURE_FLAG_KEY } from '../services/vwo';

export default function VwoDebugPanel() {
  const [expanded, setExpanded] = useState(true);
  const {
    isReady,
    isEnabled,
    variationName,
    variables,
    rawVariables,
    config,
    userId,
    sdkStatus,
    generateNewUser,
  } = useCheckoutConfig();

  return (
    <Box
      sx={{
        position: 'fixed',
        bottom: 16,
        right: 16,
        zIndex: 9999,
        width: { xs: 'calc(100% - 32px)', sm: 380 },
        maxHeight: '80vh',
        overflow: 'auto',
      }}
    >
      <Card
        sx={{
          bgcolor: '#1a1a2e',
          color: '#fff',
          borderRadius: 2,
          boxShadow: '0 8px 32px rgba(0,0,0,0.3)',
        }}
      >
        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            px: 2,
            py: 1.5,
            borderBottom: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <Typography variant="subtitle2" fontWeight={700}>
            VWO Feature Debug Panel
          </Typography>
          <IconButton
            size="small"
            onClick={() => setExpanded((e) => !e)}
            sx={{ color: 'inherit' }}
            aria-label={expanded ? 'Collapse panel' : 'Expand panel'}
          >
            {expanded ? <ExpandMoreIcon /> : <ExpandLessIcon />}
          </IconButton>
        </Box>

        <Collapse in={expanded}>
          <Box sx={{ p: 2, fontSize: '0.75rem' }}>
            <DebugRow label="SDK Status" value={sdkStatus} />
            <DebugRow label="Feature Ready" value={isReady ? 'Yes' : 'No'} />
            <DebugRow label="Feature Flag" value={VWO_FEATURE_FLAG_KEY} />
            <DebugRow label="User ID" value={userId} />
            <DebugRow label="Feature Enabled" value={isEnabled ? 'Yes' : 'No'} />
            <DebugRow label="Variation" value={variationName} />
            {config.isFallback && (
              <Chip
                label="Fallback Active"
                size="small"
                color="warning"
                sx={{ mb: 1.5, fontSize: '0.7rem' }}
              />
            )}

            <Divider sx={{ my: 1.5, borderColor: 'rgba(255,255,255,0.15)' }} />

            <Typography variant="caption" fontWeight={700} display="block" gutterBottom>
              Resolved Config
            </Typography>
            <DebugRow label="Layout" value={config.checkout_layout} />
            <DebugRow label="Payment" value={config.payment_provider} />
            <DebugRow
              label="Express Checkout"
              value={config.express_checkout_enabled ? 'Yes' : 'No'}
            />
            <DebugRow
              label="Shipping Step"
              value={config.shipping_step_enabled ? 'Yes' : 'No'}
            />
            <DebugRow
              label="Recommendations"
              value={config.recommended_products ? 'Yes' : 'No'}
            />
            <DebugRow
              label="Progress Bar"
              value={config.show_progress_bar ? 'Yes' : 'No'}
            />

            <Divider sx={{ my: 1.5, borderColor: 'rgba(255,255,255,0.15)' }} />

            <Typography variant="caption" fontWeight={700} display="block" gutterBottom>
              All Variables
            </Typography>
            <Box
              component="pre"
              sx={{
                bgcolor: 'rgba(0,0,0,0.3)',
                p: 1.5,
                borderRadius: 1,
                overflow: 'auto',
                maxHeight: 160,
                fontSize: '0.65rem',
                fontFamily: 'monospace',
                m: 0,
                mb: 2,
              }}
            >
              {JSON.stringify(rawVariables ?? variables, null, 2)}
            </Box>

            <Button
              fullWidth
              variant="contained"
              color="secondary"
              size="small"
              startIcon={<PersonAddIcon />}
              onClick={generateNewUser}
              sx={{ fontSize: '0.75rem' }}
            >
              Generate New User
            </Button>
          </Box>
        </Collapse>
      </Card>
    </Box>
  );
}

function DebugRow({ label, value }: { label: string; value: string }) {
  return (
    <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 0.5, gap: 1 }}>
      <Typography variant="caption" sx={{ opacity: 0.7, flexShrink: 0 }}>
        {label}
      </Typography>
      <Typography
        variant="caption"
        fontWeight={600}
        sx={{ textAlign: 'right', wordBreak: 'break-all' }}
      >
        {value}
      </Typography>
    </Box>
  );
}

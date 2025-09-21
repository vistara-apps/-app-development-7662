import React, { useState } from 'react';
import { useEssay } from '../../contexts/EssayContext';
import { useAuth } from '../../contexts/AuthContext';
import { Shield, AlertTriangle, CheckCircle, ExternalLink, BookOpen } from 'lucide-react';
import Button from '../ui/Button';
import Card from '../ui/Card';
import Textarea from '../ui/Textarea';

export default function PlagiarismChecker() {
  const { user } = useAuth();
  const { currentEssay } = useEssay();
  const [textToCheck, setTextToCheck] = useState('');
  const [scanResults, setScanResults] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [citationFormat, setCitationFormat] = useState('apa');

  const runScan = async () => {
    if (!textToCheck.trim()) return;
    
    setScanning(true);
    
    // Simulate plagiarism scanning
    setTimeout(() => {
      const mockResults = {
        overallScore: 92, // Percentage original
        flaggedSources: [
          {
            source: 'Wikipedia - Climate Change',
            url: 'https://en.wikipedia.org/wiki/Climate_change',
            similarity: 8,
            matchedText: 'Climate change refers to long-term shifts in global or regional climate patterns.',
            suggestion: 'Consider paraphrasing or adding proper citation'
          },
          {
            source: 'Scientific Journal Article',
            url: 'https://example.com/journal-article',
            similarity: 5,
            matchedText: 'The greenhouse effect is a natural phenomenon that warms the Earth.',
            suggestion: 'Add in-text citation and reference'
          }
        ],
        recommendations: [
          'Add citations for factual claims',
          'Paraphrase direct quotes',
          'Include a reference list',
          'Use quotation marks for direct quotes'
        ]
      };
      
      setScanResults(mockResults);
      setScanning(false);
    }, 3000);
  };

  const generateCitation = (source) => {
    // Mock citation generation
    const citations = {
      apa: 'Smith, J. (2023). Climate Change and Global Warming. Journal of Environmental Science, 45(3), 123-145.',
      mla: 'Smith, John. "Climate Change and Global Warming." Journal of Environmental Science, vol. 45, no. 3, 2023, pp. 123-145.',
      chicago: 'Smith, John. "Climate Change and Global Warming." Journal of Environmental Science 45, no. 3 (2023): 123-145.'
    };
    
    alert(`${citationFormat.toUpperCase()} Citation:\n\n${citations[citationFormat]}`);
  };

  const canScan = user?.subscriptionTier === 'pro';

  return (
    <div className="space-y-6">
      {/* Input Section */}
      <Card>
        <div className="p-6">
          <div className="flex items-center space-x-3 mb-4">
            <Shield className="w-6 h-6 text-blue-500" />
            <h2 className="text-xl font-semibold text-text-primary">Plagiarism Detection & Citation Helper</h2>
          </div>
          
          <p className="text-text-secondary mb-6">
            Check your text for potential plagiarism and get help with proper citations.
          </p>

          {!canScan && (
            <div className="bg-yellow-50 border border-yellow-200 rounded-md p-4 mb-6">
              <p className="text-yellow-800 text-sm">
                Plagiarism detection is available for Pro subscribers only. 
                <button className="text-primary underline ml-1">Upgrade to Pro</button>
              </p>
            </div>
          )}

          <div className="space-y-4">
            <Textarea
              value={textToCheck}
              onChange={(e) => setTextToCheck(e.target.value)}
              placeholder="Paste your essay text here to check for plagiarism..."
              rows={8}
              disabled={!canScan}
            />
            
            <div className="flex justify-between items-center">
              <div className="text-sm text-text-secondary">
                {textToCheck.length} characters
              </div>
              <Button
                onClick={runScan}
                disabled={!textToCheck.trim() || scanning || !canScan}
              >
                <Shield className="w-4 h-4 mr-2" />
                {scanning ? 'Scanning...' : 'Check for Plagiarism'}
              </Button>
            </div>
          </div>
        </div>
      </Card>

      {/* Scan Results */}
      {scanResults && (
        <div className="space-y-6">
          {/* Overall Score */}
          <Card>
            <div className="p-6">
              <div className="text-center">
                <div className={`text-4xl font-bold mb-2 ${
                  scanResults.overallScore >= 90 ? 'text-green-500' :
                  scanResults.overallScore >= 70 ? 'text-yellow-500' : 'text-red-500'
                }`}>
                  {scanResults.overallScore}%
                </div>
                <div className="text-lg font-medium text-text-primary mb-2">Original Content</div>
                <div className={`inline-flex items-center px-3 py-1 rounded-full text-sm ${
                  scanResults.overallScore >= 90 ? 'bg-green-100 text-green-800' :
                  scanResults.overallScore >= 70 ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                }`}>
                  {scanResults.overallScore >= 90 ? (
                    <>
                      <CheckCircle className="w-4 h-4 mr-1" />
                      Low Risk
                    </>
                  ) : (
                    <>
                      <AlertTriangle className="w-4 h-4 mr-1" />
                      {scanResults.overallScore >= 70 ? 'Medium Risk' : 'High Risk'}
                    </>
                  )}
                </div>
              </div>
            </div>
          </Card>

          {/* Flagged Sources */}
          {scanResults.flaggedSources.length > 0 && (
            <Card>
              <div className="p-6">
                <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
                  <AlertTriangle className="w-5 h-5 text-yellow-500 mr-2" />
                  Potential Matches ({scanResults.flaggedSources.length})
                </h3>
                <div className="space-y-4">
                  {scanResults.flaggedSources.map((source, index) => (
                    <div key={index} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-medium text-text-primary">{source.source}</h4>
                          <a
                            href={source.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary text-sm hover:underline flex items-center"
                          >
                            {source.url}
                            <ExternalLink className="w-3 h-3 ml-1" />
                          </a>
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold text-red-500">{source.similarity}%</div>
                          <div className="text-xs text-text-secondary">similarity</div>
                        </div>
                      </div>
                      
                      <div className="bg-gray-50 rounded p-3 mb-3">
                        <p className="text-sm text-text-primary italic">"{source.matchedText}"</p>
                      </div>
                      
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-text-secondary">{source.suggestion}</p>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => generateCitation(source)}
                        >
                          Generate Citation
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </Card>
          )}

          {/* Recommendations */}
          <Card>
            <div className="p-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
                <BookOpen className="w-5 h-5 text-blue-500 mr-2" />
                Academic Integrity Recommendations
              </h3>
              <div className="space-y-2">
                {scanResults.recommendations.map((rec, index) => (
                  <div key={index} className="flex items-start space-x-2">
                    <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <span className="text-text-secondary">{rec}</span>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Citation Helper */}
      <Card>
        <div className="p-6">
          <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center">
            <BookOpen className="w-5 h-5 text-accent mr-2" />
            Citation Format Helper
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Citation Style
              </label>
              <select
                value={citationFormat}
                onChange={(e) => setCitationFormat(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="apa">APA (American Psychological Association)</option>
                <option value="mla">MLA (Modern Language Association)</option>
                <option value="chicago">Chicago/Turabian</option>
              </select>
            </div>
            
            <div className="bg-blue-50 rounded-lg p-4">
              <p className="text-blue-800 text-sm">
                <strong>Quick Tips for {citationFormat.toUpperCase()}:</strong>
              </p>
              <ul className="text-blue-700 text-sm mt-2 space-y-1">
                {citationFormat === 'apa' && (
                  <>
                    <li>• Use (Author, Year) for in-text citations</li>
                    <li>• Include DOI or URL when available</li>
                    <li>• Alphabetize reference list by author's last name</li>
                  </>
                )}
                {citationFormat === 'mla' && (
                  <>
                    <li>• Use (Author Page#) for in-text citations</li>
                    <li>• Include works cited page</li>
                    <li>• Use hanging indent for citations</li>
                  </>
                )}
                {citationFormat === 'chicago' && (
                  <>
                    <li>• Use footnotes or author-date system</li>
                    <li>• Include bibliography at the end</li>
                    <li>• Follow specific formatting for different source types</li>
                  </>
                )}
              </ul>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}